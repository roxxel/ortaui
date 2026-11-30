import { IconArrowRight, IconPlus, IconTrash } from "@tabler/icons-react";
import type * as React from "react";

import { Preview, type PropRow, surfaceProp } from "@/components/docs/preview";
import { displayDocs } from "@/content/display";
import { extrasDocs } from "@/content/extras";
import { overlayDocs } from "@/content/overlays";
import { sidebarDocs } from "@/content/sidebar";
import { Button } from "@/registry/ortaui/ui/button";
import { Checkbox } from "@/registry/ortaui/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/ortaui/ui/field";
import { Input } from "@/registry/ortaui/ui/input";
import { Label } from "@/registry/ortaui/ui/label";
import { RadioGroup, RadioGroupItem } from "@/registry/ortaui/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectField,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/ortaui/ui/select";
import { Slider } from "@/registry/ortaui/ui/slider";
import { Switch } from "@/registry/ortaui/ui/switch";
import { Textarea } from "@/registry/ortaui/ui/textarea";

export type Doc = {
  slug: string;
  title: string;
  description: string;
  /** Short usage notes shown under the examples; `backticks` render as code. */
  notes?: string[];
  previews: React.ReactNode;
  props: PropRow[];
};

const variants = [
  "primary",
  "secondary",
  "ghost",
  "outline",
  "destructive",
  "link",
] as const;

const categories = [
  { value: null, label: "Any category" },
  { value: "landing", label: "Landing", count: 124 },
  { value: "pricing", label: "Pricing", count: 38 },
  { value: "footer", label: "Footer", count: 71 },
];

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "pear", label: "Pear" },
  { value: "plum", label: "Plum" },
];

const rootProps: PropRow[] = [
  {
    name: "className",
    type: "string",
    description: "Merged with the component classes via cn().",
  },
];

export const docs: Doc[] = [
  {
    slug: "button",
    title: "Button",
    description: "Displays a button or a component that looks like a button.",
    notes: ["Pass `render` to render it as another element, such as a link."],
    previews: (
      <>
        <Preview title="Variants">
          {variants.map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Preview>
        <Preview title="Sizes">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="icon-xs" variant="outline" aria-label="Add">
            <IconPlus aria-hidden />
          </Button>
          <Button size="icon" variant="outline" aria-label="Add">
            <IconPlus aria-hidden className="size-4" />
          </Button>
        </Preview>
        <Preview title="With icon">
          <Button>
            Continue <IconArrowRight aria-hidden className="size-4" />
          </Button>
          <Button variant="destructive">
            <IconTrash aria-hidden className="size-4" /> Delete
          </Button>
        </Preview>
        <Preview title="Disabled">
          {variants.map((v) => (
            <Button key={v} variant={v} disabled>
              {v}
            </Button>
          ))}
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost" | "outline" | "destructive" | "link"',
        default: '"primary"',
        description: "Visual style.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "icon" | "icon-xs"',
        default: '"md"',
        description:
          "xs 28px (chip-sized, for table headers and dense rows), sm 36px, md 42px; icon and icon-xs are 36px and 28px circles.",
      },
      {
        name: "render",
        type: "ReactElement",
        description: "Render as another element (Base UI), e.g. a link.",
      },
      ...rootProps,
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "A text field for forms and user input.",
    notes: [
      "Inside a grey Surface, Card or Sidebar it switches to the page fill and a visible border, so it doesn't disappear into the panel.",
    ],
    previews: (
      <>
        <Preview title="Default" className="grid max-w-sm gap-3">
          <Input placeholder="Search designs" aria-label="Search" />
          <Input defaultValue="With a value" aria-label="Value" />
        </Preview>
        <Preview title="States" className="grid max-w-sm gap-3">
          <Input disabled placeholder="Disabled" aria-label="Disabled" />
          <Input
            aria-invalid
            defaultValue="not-an-email"
            aria-label="Invalid"
          />
          <Input type="file" aria-label="File" />
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "type",
        type: "string",
        default: '"text"',
        description: "Native input type.",
      },
      ...rootProps,
    ],
  },
  {
    slug: "textarea",
    title: "Textarea",
    description:
      "Displays a form textarea or a component that looks like a textarea.",
    notes: ["Grows with its content."],
    previews: (
      <Preview title="Default and states" className="grid max-w-sm gap-3">
        <Textarea placeholder="Tell us more" aria-label="Message" />
        <Textarea disabled placeholder="Disabled" aria-label="Disabled" />
        <Textarea aria-invalid defaultValue="Invalid" aria-label="Invalid" />
      </Preview>
    ),
    props: [surfaceProp, ...rootProps],
  },
  {
    slug: "label",
    title: "Label",
    description: "Renders an accessible label associated with controls.",
    notes: ["Dims along with a disabled control."],
    previews: (
      <Preview title="With a control">
        <div className="flex items-center gap-2">
          <Checkbox id="label-demo" />
          <Label htmlFor="label-demo">Accept terms</Label>
        </div>
      </Preview>
    ),
    props: [
      {
        name: "htmlFor",
        type: "string",
        description: "Id of the control it labels.",
      },
      ...rootProps,
    ],
  },
  {
    slug: "field",
    title: "Field",
    description:
      "Combine labels, controls and help text to compose accessible form fields.",
    notes: [
      "Follows shadcn's Field API: label, control, description and error.",
      "In vertical fields the label sits inside the input, above the value.",
    ],
    previews: (
      <>
        <Preview title="Vertical" className="grid max-w-sm gap-3">
          <Field>
            <FieldLabel htmlFor="f-email">Email</FieldLabel>
            <Input id="f-email" placeholder="you@example.com" />
            <FieldDescription>We never share it.</FieldDescription>
          </Field>
          <Field data-invalid="true">
            <FieldLabel htmlFor="f-name">Name</FieldLabel>
            <Input id="f-name" aria-invalid />
            <FieldError>Name is required.</FieldError>
          </Field>
        </Preview>
        <Preview title="Label on top" className="grid max-w-sm gap-3">
          <Field labelPosition="top">
            <FieldLabel htmlFor="f-company">Company</FieldLabel>
            <Input id="f-company" placeholder="Acme Inc." />
          </Field>
        </Preview>
        <Preview title="Horizontal and groups" className="grid max-w-sm gap-3">
          <FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">Notifications</FieldLegend>
              <Field orientation="horizontal">
                <Checkbox id="f-mail" defaultChecked />
                <FieldLabel htmlFor="f-mail">Email</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Switch id="f-push" />
                <FieldLabel htmlFor="f-push">Push</FieldLabel>
              </Field>
            </FieldSet>
          </FieldGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "responsive"',
        default: '"vertical"',
        description: "On Field. Layout of label and control.",
      },
      {
        name: "labelPosition",
        type: '"inset" | "top"',
        default: '"inset"',
        description:
          'On Field. "inset" puts the label inside an Input or Textarea, above the value (vertical only); "top" keeps it above the control.',
      },
      {
        name: "errors",
        type: "{ message?: string }[]",
        description: "On FieldError. Alternative to children.",
      },
      ...rootProps,
    ],
  },
  {
    slug: "select",
    title: "Select",
    description:
      "Displays a list of options for the user to pick from, triggered by a button.",
    notes: [
      "A highlight slides between options as you hover or use the arrow keys.",
    ],
    previews: (
      <>
        <Preview title="SelectField">
          <SelectField
            label="Category"
            options={categories}
            defaultValue={null}
            aria-label="Category"
          />
          <SelectField
            label="Category"
            orientation="vertical"
            options={categories}
            defaultValue={null}
            aria-label="Category (vertical)"
          />
          <SelectField
            options={categories}
            defaultValue="pricing"
            aria-label="Category with counts"
          />
          <SelectField
            options={categories}
            disabled
            defaultValue="landing"
            aria-label="Disabled"
          />
        </Preview>
        <Preview title="Composed">
          <Select items={fruits} defaultValue="pear">
            <SelectTrigger aria-label="Fruit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruit</SelectLabel>
                {fruits.map((f) => (
                  <SelectItem key={f.value} value={f.value}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "options",
        type: "{ value: string | null; label: string; count?: number }[]",
        description: "SelectField only. null is a real value, use it for Any.",
      },
      {
        name: "label",
        type: "ReactNode",
        description: "SelectField only. Muted label in the trigger.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description:
          "SelectField only. Inline prefix (horizontal) or stacked above the value like Field's inset label (vertical).",
      },
      {
        name: "count",
        type: "number",
        description: "SelectItem. Shown on the right until selected.",
      },
      {
        name: "value / defaultValue / onValueChange",
        type: "Base UI Select.Root",
        description: "Controlled or uncontrolled state.",
      },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description:
      "A control that allows the user to toggle between checked and not checked.",
    previews: (
      <Preview title="States">
        {(
          [
            ["Unchecked", {}],
            ["Checked", { defaultChecked: true }],
            ["Indeterminate", { indeterminate: true }],
            ["Disabled", { disabled: true }],
            ["Invalid", { "aria-invalid": true }],
          ] as const
        ).map(([label, props]) => (
          <div key={label} className="flex items-center gap-2">
            <Checkbox id={`cb-${label}`} {...props} />
            <Label htmlFor={`cb-${label}`}>{label}</Label>
          </div>
        ))}
      </Preview>
    ),
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean",
        description: "Controlled or uncontrolled state.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        description: "Mixed state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Called when toggled.",
      },
    ],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    description:
      "A set of checkable buttons where no more than one can be checked at a time.",
    previews: (
      <>
        <Preview title="Default">
          <RadioGroup defaultValue="a" aria-label="Plan">
            {["a", "b", "c"].map((v) => (
              <div key={v} className="flex items-center gap-2">
                <RadioGroupItem id={`rg-${v}`} value={v} />
                <Label htmlFor={`rg-${v}`}>Option {v.toUpperCase()}</Label>
              </div>
            ))}
          </RadioGroup>
        </Preview>
        <Preview title="Disabled">
          <RadioGroup defaultValue="a" disabled aria-label="Disabled">
            <div className="flex items-center gap-2">
              <RadioGroupItem id="rg-d" value="a" />
              <Label htmlFor="rg-d">Disabled</Label>
            </div>
          </RadioGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "On RadioGroup.",
      },
      {
        name: "value",
        type: "string",
        description: "On RadioGroupItem.",
      },
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    description: "A control that allows the user to toggle between on and off.",
    notes: [
      "The thumb takes the primary colour when on; the track stays neutral.",
    ],
    previews: (
      <Preview title="States">
        {(
          [
            ["Off", {}],
            ["On", { defaultChecked: true }],
            ["Disabled", { disabled: true }],
            ["Disabled on", { disabled: true, defaultChecked: true }],
          ] as const
        ).map(([label, props]) => (
          <div key={label} className="flex items-center gap-2">
            <Switch id={`sw-${label}`} {...props} />
            <Label htmlFor={`sw-${label}`}>{label}</Label>
          </div>
        ))}
      </Preview>
    ),
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean",
        description: "Controlled or uncontrolled state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Called when toggled.",
      },
    ],
  },
  {
    slug: "slider",
    title: "Slider",
    description:
      "An input where the user selects a value from within a given range.",
    notes: ["Pass two values for a range."],
    previews: (
      <>
        <Preview title="Single" className="grid max-w-sm gap-6">
          <Slider defaultValue={[40]} aria-label="Volume" />
          <Slider defaultValue={[40]} disabled aria-label="Disabled" />
        </Preview>
        <Preview title="Range" className="grid max-w-sm">
          <Slider defaultValue={[20, 70]} aria-label="Range" />
        </Preview>
      </>
    ),
    props: [
      {
        name: "value / defaultValue",
        type: "number | number[]",
        description: "One entry per thumb.",
      },
      { name: "min / max / step", type: "number", description: "Bounds." },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Called while dragging.",
      },
      surfaceProp,
    ],
  },
  ...overlayDocs,
  ...displayDocs,
  ...extrasDocs,
  ...sidebarDocs,
];
