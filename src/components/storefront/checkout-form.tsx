"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { FulfillmentMode } from "@/types/product";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { TextArea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPicker } from "@/components/map/map-picker";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/currency";

const schema = yup.object({
  customerName: yup.string().required("Nama wajib diisi"),
  phone: yup.string().required("Nomor telepon wajib diisi"),
  email: yup.string().email("Format email tidak valid").optional(),
  fulfillmentMode: yup.mixed<FulfillmentMode>().required(),
  tableNumber: yup.string().when("fulfillmentMode", {
    is: "dine-in",
    then: (schema) => schema.required("Isi nomor meja"),
    otherwise: (schema) => schema.optional(),
  }),
  guestCount: yup
    .number()
    .transform((value) => (Number.isNaN(value) ? undefined : value))
    .when("fulfillmentMode", {
      is: "dine-in",
      then: (schema) => schema.required("Jumlah tamu?").min(1),
      otherwise: (schema) => schema.optional(),
    }),
  pickupTime: yup.string().when("fulfillmentMode", {
    is: "takeaway",
    then: (schema) => schema.required("Pilih waktu ambil"),
    otherwise: (schema) => schema.optional(),
  }),
  deliveryAddress: yup.string().when("fulfillmentMode", {
    is: "delivery",
    then: (schema) => schema.required("Alamat wajib"),
    otherwise: (schema) => schema.optional(),
  }),
  location: yup
    .object({ lat: yup.number().required(), lng: yup.number().required() })
    .nullable()
    .when("fulfillmentMode", {
      is: "delivery",
      then: (schema) => schema.required("Tandai titik antar"),
      otherwise: (schema) => schema.nullable(),
    }),
  paymentMethod: yup.string().required("Pilih metode bayar"),
  notes: yup.string().optional(),
});

export type CheckoutFormValues = yup.InferType<typeof schema>;

interface CheckoutFormProps {
  initialMode: FulfillmentMode;
  onSuccess: (values: CheckoutFormValues) => void;
}

export const CheckoutForm = ({ initialMode, onSuccess }: CheckoutFormProps) => {
  const { total } = useCart();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      fulfillmentMode: initialMode,
      paymentMethod: "qris",
    },
  });

  const fulfillmentMode = useWatch({ control, name: "fulfillmentMode" }) ?? initialMode;
  const location = useWatch({ control, name: "location" });

  useEffect(() => {
    setValue("fulfillmentMode", initialMode);
  }, [initialMode, setValue]);

  const fees = {
    tax: total * 0.1,
    service: total * 0.05,
  };

  const onSubmit = (values: CheckoutFormValues) => {
    onSuccess(values);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Nama lengkap" error={errors.customerName?.message} {...register("customerName")} />
        <Input label="Nomor telepon" error={errors.phone?.message} {...register("phone")} />
        <Input label="Email" error={errors.email?.message} {...register("email")} />
        <Select label="Metode bayar" error={errors.paymentMethod?.message} {...register("paymentMethod")}>
          <option value="qris">QRIS</option>
          <option value="transfer">Transfer Bank</option>
          <option value="cash">Cash</option>
        </Select>
      </div>

      {fulfillmentMode === "dine-in" && (
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Nomor meja" error={errors.tableNumber?.message} {...register("tableNumber")} />
          <Input
            label="Jumlah tamu"
            type="number"
            min={1}
            error={errors.guestCount?.message}
            {...register("guestCount")}
          />
        </div>
      )}

      {fulfillmentMode === "takeaway" && (
        <div className="grid gap-4 md:grid-cols-2">
          <Select label="Waktu ambil" error={errors.pickupTime?.message} {...register("pickupTime")}>
            <option value="15">15 menit lagi</option>
            <option value="30">30 menit lagi</option>
            <option value="45">45 menit lagi</option>
          </Select>
          <Input label="Catatan pickup" placeholder="Sebutkan nama penerima" {...register("notes")} />
        </div>
      )}

      {fulfillmentMode === "delivery" && (
        <div className="space-y-4">
          <Input label="Alamat lengkap" error={errors.deliveryAddress?.message} {...register("deliveryAddress")} />
          <MapPicker
            value={location ?? undefined}
            onChange={(coords) => setValue("location", coords, { shouldValidate: true })}
          />
          {errors.location?.message && (
            <p className="text-xs text-red-500">{errors.location.message}</p>
          )}
        </div>
      )}

      <TextArea label="Catatan tambahan" placeholder="Allergy info, instruksi driver, dll" {...register("notes")} />

      <div className="rounded-3xl bg-[var(--muted)]/60 p-5">
        <div className="flex justify-between text-sm text-[var(--muted-foreground)]">
          <span>Subtotal</span>
          <span>{formatCurrency(total)}</span>
        </div>
        <div className="flex justify-between text-sm text-[var(--muted-foreground)]">
          <span>Tax 10%</span>
          <span>{formatCurrency(fees.tax)}</span>
        </div>
        <div className="flex justify-between text-sm text-[var(--muted-foreground)]">
          <span>Service 5%</span>
          <span>{formatCurrency(fees.service)}</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-semibold text-[var(--foreground)]">
            Total bayar
          </p>
          <p className="text-2xl font-bold text-[var(--accent)]">
            {formatCurrency(total + fees.tax + fees.service)}
          </p>
        </div>
      </div>

      <Button type="submit" variant="secondary" fullWidth disabled={isSubmitting}>
        Bayar & Konfirmasi
      </Button>
    </form>
  );
};
