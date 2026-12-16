import { type FormEvent, useRef, useState } from 'react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export const CONTACT_NAME_MAX_LENGTH = 80;
export const CONTACT_MESSAGE_MAX_LENGTH = 1000;

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  procedure?: string;
  message?: string;
}

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function useWhatsAppContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [procedure, setProcedure] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const externalLinkRef = useRef<HTMLAnchorElement>(null);

  const updateName = (value: string) => {
    setName(value);
    setReadyUrl(null);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const updatePhone = (value: string) => {
    setPhone(formatBrazilianPhone(value));
    setReadyUrl(null);
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
  };

  const updateProcedure = (value: string) => {
    setProcedure(value);
    setReadyUrl(null);
    if (errors.procedure) setErrors((prev) => ({ ...prev, procedure: undefined }));
  };

  const updateMessage = (value: string) => {
    setMessage(value);
    setReadyUrl(null);
    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
  };

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para iniciarmos o atendimento.';
    } else if (name.trim().length > CONTACT_NAME_MAX_LENGTH) {
      nextErrors.name = `Informe no máximo ${CONTACT_NAME_MAX_LENGTH} caracteres no nome.`;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um número de WhatsApp válido com DDD.';
    }
    if (!procedure) {
      nextErrors.procedure = 'Selecione um procedimento de interesse.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Conte brevemente o que deseja avaliar.';
    } else if (message.trim().length > CONTACT_MESSAGE_MAX_LENGTH) {
      nextErrors.message = `Escreva uma mensagem com até ${CONTACT_MESSAGE_MAX_LENGTH} caracteres.`;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setReadyUrl(null);
      return;
    }

    const composedMessage = `Olá, Dra. Marcela! Sou ${name.trim()} (WhatsApp: ${phone.trim()}). Tenho interesse em: ${procedure}. ${message.trim()}`;
    const url = buildWhatsAppUrl(composedMessage);
    setReadyUrl(url);

    requestAnimationFrame(() => {
      externalLinkRef.current?.click();
    });
  };

  return {
    name,
    phone,
    procedure,
    message,
    errors,
    readyUrl,
    externalLinkRef,
    updateName,
    updatePhone,
    updateProcedure,
    updateMessage,
    handleSubmit,
  };
}
