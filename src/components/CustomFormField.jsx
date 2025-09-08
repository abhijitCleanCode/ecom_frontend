import { useState } from "react";
// date component
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// phone input component
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";

// form imports
import { FormFieldType } from "@/lib/helpers";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

// icons
import { Calendar, Eye, EyeOff } from "lucide-react";
import { Select, SelectContent, SelectTrigger, SelectValue } from "./ui/select";

// render all different kinds of field depending on the form field type
const RenderField = ({ field, props }) => {
  const {
    fieldType,
    IconComponent,
    placeholder,
    dateFormat,
    showTimeSelect,
    renderSkeleton,
    type,
  } = props;
  const [showPassword, setShowPassword] = useState(false);

  switch (fieldType) {
    case FormFieldType.INPUT:
      return (
        <div className="flex items-center rounded-md border border-dark-700">
          {IconComponent && (
            <IconComponent
              height={24}
              width={24}
              className="ml-2"
              color="#76828D"
            />
          )}
          <FormControl>
            <Input
              placeholder={placeholder}
              type={showPassword ? "text" : type}
              {...field}
              className="shad-input border-0"
              disabled={props.disabled}
            />
          </FormControl>
          {type === "password" && (
            <Button
              variant="ghost"
              className="mr-2 focus:outline-none"
              onClick={() => setShowPassword(!showPassword)}
              type="button"
            >
              {showPassword ? (
                <EyeOff size={20} color="#76828D" />
              ) : (
                <Eye size={20} color="#76828D" />
              )}
            </Button>
          )}
        </div>
      );
    case FormFieldType.TEXTAREA:
      return (
        <FormControl>
          <Textarea
            placeholder={placeholder}
            {...field}
            className="shad-textArea"
            disabled={props.disabled}
            rows="5"
          />
        </FormControl>
      );
    case FormFieldType.PHONE_INPUT:
      return (
        <FormControl>
          <PhoneInput
            defaultCountry="IN"
            placeholder={placeholder}
            international
            withCountryCallingCode
            value={field.value}
            onChange={field.onChange}
            className="input-phone"
          />
        </FormControl>
      );
    case FormFieldType.SELECT:
      return (
        <FormControl>
          <Select onValueChange={field.onChange} value={field.value}>
            <SelectTrigger className="shad-select-trigger">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent className="shad-select-content">
              {props.children}
            </SelectContent>
          </Select>
        </FormControl>
      );
    case FormFieldType.CHECKBOX:
      return (
        <FormControl>
          <div className="flex items-center gap-4">
            <Checkbox
              id={props.name}
              checked={!!field.value}
              onCheckedChange={(checked) => field.onChange(!!checked)}
            />
            <label htmlFor={props.name} className="checkbox-label">
              {props.label}
            </label>
          </div>
        </FormControl>
      );
    case FormFieldType.DATE_PICKER:
      return (
        <div className="flex items-center rounded-md border border-dark-700">
          <span>
            <Calendar className="ml-2" size={24} />
          </span>
          <FormControl>
            <DatePicker
              selected={field.value} // field.value holds the actual value instead of startDate
              onChange={(date) => field.onChange(date)}
              dateFormat={dateFormat || "dd/MM/yyyy"}
              showTimeSelect={showTimeSelect ?? false}
              timeInputLabel="Time:"
              wrapperClassName="date-picker" // it will give some space
              className="px-2 shad-input w-full border-0"
              placeholderText="dd/mm/yyyy"
            />
          </FormControl>
        </div>
      );
    default:
      break;
  }
};

const CustomFormField = (props) => {
  const { control, fieldType, name, label } = props;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex-1">
          {fieldType !== FormFieldType.CHECKBOX && label && (
            <FormLabel className="shad-input-label">{label}</FormLabel>
          )}

          <RenderField field={field} props={props} />

          <FormMessage className="text-[#EA6365] text-sm mt-1 animate-pulse" />
        </FormItem>
      )}
    />
  );
};

export default CustomFormField;
