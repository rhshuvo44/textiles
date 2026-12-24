"use client";

import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import { emailJsConfig } from "@/config/env";
import { subjects } from "@/content";
import { FormData } from "@/types";
import emailjs from "@emailjs/browser";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (form: HTMLFormElement) => {
    const { serviceId, templateId, publicKey, isConfigured } =
      emailJsConfig.contactForm;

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
    <div id="contact-form" className="scroll-mt-24 p-5 md:p-10">
      <h2 className="sr-only">Contact form</h2>
      <form
        onSubmit={onFormSubmit}
        aria-label="Contact form"
        className="p-4 space-y-4 bg-base-100 shadow-xl rounded-lg"
        data-aos="fade-up"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            register={register}
            name="fullName"
            placeholder="Name *"
            error={errors.fullName}
            validation={{ required: "Name is required" }}
          />

          <InputField
            register={register}
            name="email"
            type="email"
            placeholder="Email *"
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
            placeholder="Phone *"
            error={errors.phone}
            validation={{ required: "Phone is required" }}
          />
          <InputField
            register={register}
            name="whatsapp"
            type="tel"
            placeholder="WhatsApp (Optional)"
          />
          <InputField
            register={register}
            name="linkedin"
            placeholder="LinkedIn (Optional)"
          />
          <SelectField
            register={register}
            name="subject"
            options={subjects}
            placeholder="-- Select Subject --"
            error={errors.subject}
          />
        </div>

        <InputField
          register={register}
          name="message"
          isTextArea
          placeholder="Your Message *"
          error={errors.message}
          validation={{ required: "Message is required" }}
        />
        <PolymorphicButton text="Send Message" isSubmitting={isSubmitting} />
      </form>
    </div>
  );
}
