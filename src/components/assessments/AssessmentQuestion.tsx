
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Option {
  value: string;
  label: string;
}

interface AssessmentQuestionProps {
  question: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

export default function AssessmentQuestion({
  question,
  options,
  value,
  onChange
}: AssessmentQuestionProps) {
  return (
    <div className="space-y-6">
      <div className="text-lg font-medium text-gray-900">
        {question}
      </div>
      <RadioGroup 
        value={value}
        onValueChange={onChange}
        className="space-y-3"
      >
        {options.map((option) => (
          <div 
            key={option.value} 
            className="flex items-center space-x-2 border border-gray-200 rounded-md p-3 hover:bg-sage-50 transition-colors"
          >
            <RadioGroupItem 
              value={option.value} 
              id={`option-${option.value}`} 
              className="text-sage-600"
            />
            <Label 
              htmlFor={`option-${option.value}`}
              className="flex-grow cursor-pointer font-medium"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
