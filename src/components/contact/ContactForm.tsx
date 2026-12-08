'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, Mail, Send, User, type LucideIcon } from 'lucide-react';

import { contactFormSchema, ContactFormValues } from '@/lib/schemas';
import { sendContactEmail } from '@/app/contact/actions';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, useFormField } from '@/components/ui/form';

const labelClass = 'font-mono text-[10px] uppercase tracking-[0.09em] text-muted-foreground';
const fieldClass = 'h-11 rounded-lg border-border text-[13.5px] md:text-[13.5px]';

/** Mensaje de error del campo: texto en `foreground`, el color vive solo en el icono (S6). */
function FieldError() {
  const { error, formMessageId } = useFormField();

  if (!error) {
    return null;
  }

  return (
    <p id={formMessageId} role="alert" className="flex items-start gap-1.5 text-[12px] leading-relaxed text-foreground">
      <AlertCircle className="mt-0.5 size-3.5 flex-none text-destructive" aria-hidden="true" />
      {String(error.message ?? '')}
    </p>
  );
}

function IconInput({ icon: Icon, className, ...props }: React.ComponentProps<'input'> & { icon: LucideIcon }) {
  return (
    <div className="relative">
      <Icon
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input {...props} className={cn(fieldClass, 'pl-9', className)} />
    </div>
  );
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    setError(null);

    const result = await sendContactEmail(data);

    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
      form.reset();
    } else {
      setError(result.error ?? 'Error al enviar el mensaje. Intenta de nuevo.');
    }
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      {isSuccess ? (
        <div>
          <div
            role="status"
            className="flex items-start gap-3 rounded-lg border border-border bg-muted p-3.5"
          >
            <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
            <div>
              <p className="text-[13.5px] font-semibold text-foreground">Mensaje enviado</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                Gracias. Respondo a {profile.email} en menos de 24 horas.
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setIsSuccess(false)}>
            Enviar otro mensaje
          </Button>
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-[12.5px] leading-relaxed text-foreground sm:col-span-2"
              >
                <AlertCircle className="mt-0.5 size-4 flex-none text-destructive" aria-hidden="true" />
                {error}
              </p>
            )}

            <FormField
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className={labelClass}>Nombre</FormLabel>
                  <FormControl>
                    <IconInput
                      icon={User}
                      autoComplete="name"
                      placeholder="Tu nombre"
                      className={fieldState.error ? 'border-destructive' : undefined}
                      {...field}
                    />
                  </FormControl>
                  <FieldError />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className={labelClass}>Email</FormLabel>
                  <FormControl>
                    <IconInput
                      icon={Mail}
                      type="email"
                      autoComplete="email"
                      placeholder="tu@email.com"
                      className={fieldState.error ? 'border-destructive' : undefined}
                      {...field}
                    />
                  </FormControl>
                  <FieldError />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field, fieldState }) => (
                <FormItem className="space-y-1.5 sm:col-span-2">
                  <FormLabel className={labelClass}>Mensaje</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Cuéntame en qué puedo ayudarte..."
                      className={cn(
                        'min-h-[160px] resize-y rounded-lg border-border py-3 text-[13.5px] md:text-[13.5px]',
                        fieldState.error && 'border-destructive',
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FieldError />
                </FormItem>
              )}
            />

            <div className="sm:col-span-2">
              <Button type="submit" className="h-11 w-full gap-2 px-5 sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Enviar mensaje
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
}
