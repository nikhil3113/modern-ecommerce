import { Controller, FieldValues, Control, Path } from "react-hook-form";
import {
  FormControl,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface FormFieldProps<T extends FieldValues> {
  name: keyof T;
  control: Control<T>;
  label: string;
  placeholder?: string;
  type?: string;
  description?: string;
}

const FormFields = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  description,
}: FormFieldProps<T>) => {
  return (
    <FormItem className="space-y-2">
      <FormLabel className="eyebrow block text-[11px] text-muted-foreground">
        {label}
      </FormLabel>
      <Controller
        name={name as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <>
            <FormControl>
              {type === "textarea" ? (
                <Textarea
                  {...field}
                  placeholder={placeholder}
                  aria-invalid={!!fieldState.error}
                  onChange={(e) => field.onChange(e.target.value)}
                  rows={5}
                />
              ) : (
                <Input
                  {...field}
                  value={field.value ?? ""}
                  placeholder={placeholder}
                  type={type}
                  step={type === "number" ? "any" : undefined}
                  inputMode={type === "number" ? "decimal" : undefined}
                  aria-invalid={!!fieldState.error}
                  onChange={(e) =>
                    type === "number"
                      ? field.onChange(
                          e.target.value === "" ? "" : Number(e.target.value)
                        )
                      : field.onChange(e.target.value)
                  }
                />
              )}
            </FormControl>
            {description && (
              <FormDescription className="text-xs leading-relaxed text-muted-foreground">
                {description}
              </FormDescription>
            )}
            {fieldState.error && (
              <FormMessage className="text-xs font-semibold text-tangerine">
                {fieldState.error.message}
              </FormMessage>
            )}
          </>
        )}
      />
    </FormItem>
  );
};

export default FormFields;
