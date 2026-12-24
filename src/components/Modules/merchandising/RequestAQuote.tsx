"use client";

import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import { emailJsConfig } from "@/config/env";
import { siteConfig } from "@/config/site";
import { fabrics, styles, yarns } from "@/content";
import { QuoteFormData } from "@/types";
import emailjs from "@emailjs/browser";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const RequestAQuote = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormData>();

  const onSubmit = async (form: HTMLFormElement) => {
    const { serviceId, templateId, publicKey, isConfigured } =
      emailJsConfig.requestQuote;

    if (!isConfigured || !serviceId || !templateId || !publicKey) {
      toast.error("Email service is not configured yet.");
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);

      reset();
      toast.success("Message sent successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message.");
    }
  };

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    void handleSubmit(() => onSubmit(form))(event);
  };

  return (
    <section className="scroll-mt-24 md:p-10 p-5 text-center" id="quote">
      <h2 className="text-4xl sm:text-5xl font-bold mb-6" data-aos="fade-up">
        Request a Quote
      </h2>

      <form
        onSubmit={onFormSubmit}
        aria-label="Request a quote form"
        className="space-y-4"
        data-aos="fade-up"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            register={register}
            name="name"
            placeholder="Name"
            error={errors.name}
            validation={{ required: "Name is required" }}
          />
          <InputField
            register={register}
            name="company"
            placeholder="Company"
          />
          <InputField
            register={register}
            name="email"
            type="email"
            placeholder="Email"
            error={errors.email}
            validation={{
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            }}
          />
          <InputField
            register={register}
            name="phone"
            type="tel"
            placeholder="Phone"
            error={errors.phone}
            validation={{ required: "Phone is required" }}
          />
          <InputField
            register={register}
            name="whatsapp"
            type="tel"
            placeholder="WhatsApp (Optional)"
          />
          <SelectField
            register={register}
            name="category"
            options={styles}
            placeholder="Select Product Category"
            error={errors.category}
          />
          <InputField
            register={register}
            name="quantity"
            type="number"
            placeholder="Quantity"
            error={errors.quantity}
            validation={{ required: "Quantity is required" }}
          />
          <SelectField
            register={register}
            name="fabric"
            options={fabrics}
            placeholder="Select Fabric Type"
            error={errors.fabric}
          />
          <SelectField
            register={register}
            name="yarn"
            options={yarns}
            placeholder="Select Yarn Type"
            error={errors.yarn}
          />
          <InputField
            register={register}
            name="ratio"
            type="number"
            placeholder="Ratio"
            error={errors.ratio}
            validation={{ required: "Ratio is required" }}
          />
        </div>
        <InputField
          register={register}
          name="GSM"
          type="number"
          placeholder="GSM"
          error={errors.GSM}
          validation={{ required: "GSM is required" }}
        />

        <PolymorphicButton text="Submit" isSubmitting={isSubmitting} />
      </form>

      <a
        href={siteConfig.contact.whatsappUrl}
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 btn btn-primary rounded-full shadow-lg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span aria-hidden="true">💬</span>
      </a>
    </section>
  );
};

export default RequestAQuote;
