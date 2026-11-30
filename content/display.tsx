import {
  IconAlertCircle,
  IconAlertTriangle,
  IconBold,
  IconFolderOpen,
  IconInfoCircle,
  IconItalic,
  IconMail,
  IconSearch,
  IconSelector,
  IconShieldCheck,
  IconUnderline,
  IconUser,
} from "@tabler/icons-react";
import {
  ChipRemovableDemo,
  ChipToggleDemo,
} from "@/components/docs/display-demos";
import { Preview, type PropRow, surfaceProp } from "@/components/docs/preview";
import {
  CardDemo,
  ControlsDemo,
  DialogDemo,
} from "@/components/docs/surface-demos";
import {
  TableCardDemo,
  TableEmptyDemo,
  TableLoadingDemo,
  TablePaginationDemo,
  TableRichCellsDemo,
  TableSelectionDemo,
  TableWideDemo,
} from "@/components/docs/table-demos";
import type { Doc } from "@/content/components";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/ortaui/ui/accordion";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/registry/ortaui/ui/alert";
import { AspectRatio } from "@/registry/ortaui/ui/aspect-ratio";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/ortaui/ui/avatar";
import { Badge } from "@/registry/ortaui/ui/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/ortaui/ui/breadcrumb";
import { Button } from "@/registry/ortaui/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/registry/ortaui/ui/button-group";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ortaui/ui/card";
import { Chip } from "@/registry/ortaui/ui/chip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/ortaui/ui/collapsible";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/ortaui/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupLabel,
  InputGroupSeparator,
  InputGroupStack,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/ortaui/ui/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/ortaui/ui/input-otp";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/registry/ortaui/ui/item";
import { Kbd, KbdGroup } from "@/registry/ortaui/ui/kbd";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/ortaui/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/ortaui/ui/pagination";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/ortaui/ui/progress";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";
import { Separator } from "@/registry/ortaui/ui/separator";
import { Skeleton } from "@/registry/ortaui/ui/skeleton";
import { Spinner } from "@/registry/ortaui/ui/spinner";
import { Surface } from "@/registry/ortaui/ui/surface";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/ortaui/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/ortaui/ui/tabs";
import { Toggle } from "@/registry/ortaui/ui/toggle";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/ortaui/ui/toggle-group";

const className: PropRow = {
  name: "className",
  type: "string",
  description: "Merged with the component classes via cn().",
};

const avatarSrc = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#3548fe"/><circle cx="24" cy="19" r="8" fill="#fff" opacity=".9"/><path d="M8 44c2-10 9-14 16-14s14 4 16 14z" fill="#fff" opacity=".9"/></svg>',
)}`;

const sceneSrc = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3548fe"/><stop offset="1" stop-color="#8f9bff"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/><circle cx="120" cy="30" r="14" fill="#fff" opacity=".7"/></svg>',
)}`;

const invoices = [
  { id: "INV-001", status: "Paid", method: "Card", amount: "$250.00" },
  { id: "INV-002", status: "Pending", method: "Transfer", amount: "$150.00" },
  { id: "INV-003", status: "Unpaid", method: "Card", amount: "$350.00" },
];

const navLinks = [
  { title: "Overview", text: "What ortaui is and how it feels." },
  { title: "Install", text: "Add the style, then components." },
  { title: "Motion", text: "Easing, durations and highlights." },
];

export const displayDocs: Doc[] = [
  {
    slug: "tabs",
    title: "Tabs",
    description:
      "A set of layered sections of content, known as tab panels, that are displayed one at a time.",
    notes: [
      "Arrow keys move between tabs and activate them; the highlight follows both keyboard and pointer.",
    ],
    previews: (
      <>
        <Preview title="Default" className="grid gap-4">
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className="text-muted-foreground">
              Change your name and email address.
            </TabsContent>
            <TabsContent value="password" className="text-muted-foreground">
              Update your password.
            </TabsContent>
            <TabsContent value="billing" className="text-muted-foreground">
              Manage your plan.
            </TabsContent>
          </Tabs>
        </Preview>
        <Preview title="With a disabled tab">
          <Tabs defaultValue="a">
            <TabsList>
              <TabsTrigger value="a">Overview</TabsTrigger>
              <TabsTrigger value="b" disabled>
                Reports
              </TabsTrigger>
              <TabsTrigger value="c">Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "value / defaultValue",
        type: "string",
        description: "On Tabs. The active tab.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "On Tabs. Called when the active tab changes.",
      },
      {
        name: "activateOnFocus",
        type: "boolean",
        default: "true",
        description:
          "On TabsList. Arrow keys activate the focused tab, which moves the highlight.",
      },
      {
        name: "value",
        type: "string",
        description: "On TabsTrigger and TabsContent: links the two.",
      },
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "A two-state button that can be either on or off.",
    previews: (
      <>
        <Preview title="Variants">
          <Toggle aria-label="Bold">
            <IconBold aria-hidden />
          </Toggle>
          <Toggle variant="outline" aria-label="Italic" defaultPressed>
            <IconItalic aria-hidden />
          </Toggle>
          <Toggle>Default</Toggle>
          <Toggle variant="outline">Outline</Toggle>
        </Preview>
        <Preview title="Sizes and states">
          <Toggle size="sm">Small</Toggle>
          <Toggle size="md">Medium</Toggle>
          <Toggle size="icon" aria-label="Underline">
            <IconUnderline aria-hidden />
          </Toggle>
          <Toggle defaultPressed>Pressed</Toggle>
          <Toggle disabled>Disabled</Toggle>
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "outline"',
        default: '"default"',
        description:
          "Pressed fills with the hover tone, or inverts for outline.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "icon"',
        default: '"md"',
        description: "Same heights as Button.",
      },
      {
        name: "pressed / defaultPressed",
        type: "boolean",
        description: "Controlled or uncontrolled state.",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        description: "Called when toggled.",
      },
    ],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    description: "A set of two-state buttons that can be toggled on or off.",
    notes: [
      "With a single selection one highlight slides to the pressed item; with `multiple`, every pressed item gets its own fill.",
    ],
    previews: (
      <>
        <Preview title="Single (sliding highlight)">
          <ToggleGroup defaultValue={["left"]} aria-label="Alignment">
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup size="sm" defaultValue={["b"]} aria-label="Density">
            <ToggleGroupItem value="a">Compact</ToggleGroupItem>
            <ToggleGroupItem value="b">Cozy</ToggleGroupItem>
            <ToggleGroupItem value="c" disabled>
              Roomy
            </ToggleGroupItem>
          </ToggleGroup>
        </Preview>
        <Preview title="Multiple">
          <ToggleGroup multiple defaultValue={["bold"]} aria-label="Formatting">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <IconBold aria-hidden />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <IconItalic aria-hidden />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline">
              <IconUnderline aria-hidden />
            </ToggleGroupItem>
          </ToggleGroup>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "Pressed item values.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description:
          "Allow several pressed items; turns off the sliding highlight.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "Item height 28px or 32px.",
      },
      {
        name: "onValueChange",
        type: "(value: string[]) => void",
        description: "Called when the selection changes.",
      },
    ],
  },
  {
    slug: "accordion",
    title: "Accordion",
    description:
      "A vertically stacked set of interactive headings that each reveal a section of content.",
    previews: (
      <>
        <Preview title="Single" className="grid max-w-lg">
          <Accordion defaultValue={["one"]}>
            <AccordionItem value="one">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It follows the WAI-ARIA accordion pattern on Base UI.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="two">
              <AccordionTrigger>Is it styled?</AccordionTrigger>
              <AccordionContent>
                Quiet colours, one divider per item, no extra chrome.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="three" disabled>
              <AccordionTrigger>Disabled item</AccordionTrigger>
              <AccordionContent>Hidden.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Preview>
        <Preview title="Multiple" className="grid max-w-lg">
          <Accordion multiple defaultValue={["a", "b"]}>
            <AccordionItem value="a">
              <AccordionTrigger>First</AccordionTrigger>
              <AccordionContent>Stays open while others open.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Second</AccordionTrigger>
              <AccordionContent>Also open.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Preview>
      </>
    ),
    props: [
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "On Accordion. Open item values.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "On Accordion. Allow several open items.",
      },
      {
        name: "value",
        type: "string",
        description: "On AccordionItem.",
      },
    ],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    description: "An interactive component that expands and collapses a panel.",
    notes: ["The trigger is unstyled; pass `render` to use a Button."],
    previews: (
      <Preview title="Default" className="grid max-w-sm gap-3">
        <Collapsible>
          <div className="flex items-center justify-between gap-3">
            <span className="font-medium text-sm">3 starred repositories</span>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Toggle" />
              }
            >
              <IconSelector aria-hidden className="size-4" />
            </CollapsibleTrigger>
          </div>
          <div className="mt-2 rounded-2xl border border-border px-4 py-2 text-sm font-medium">
            orta/ui
          </div>
          <CollapsibleContent className="grid gap-2">
            <div className="mt-2 rounded-2xl border border-border px-4 py-2 text-sm font-medium">
              orta/icons
            </div>
            <div className="rounded-2xl border border-border px-4 py-2 text-sm font-medium">
              orta/docs
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Preview>
    ),
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        description: "On Collapsible.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "On Collapsible.",
      },
    ],
  },
  {
    slug: "card",
    title: "Card",
    description: "Displays a card with header, content and footer.",
    previews: (
      <>
        <Preview title="Default" className="grid max-w-sm">
          <Card>
            <CardHeader>
              <CardTitle>Plan</CardTitle>
              <CardDescription>
                Everything in the free tier, plus more.
              </CardDescription>
              <CardAction>
                <Badge variant="primary">Pro</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>$12 per month, billed yearly.</CardContent>
            <CardFooter className="justify-between">
              <span className="text-muted-foreground text-sm font-medium">
                Renews in May
              </span>
              <Button size="sm">Manage</Button>
            </CardFooter>
          </Card>
        </Preview>
        <Preview title="Small, with media" className="grid max-w-sm">
          <Card size="sm">
            {/* biome-ignore lint/performance/noImgElement: inline demo image */}
            <img
              src={sceneSrc}
              alt=""
              className="aspect-video w-full object-cover"
            />
            <CardHeader>
              <CardTitle>Quiet by default</CardTitle>
              <CardDescription>A compact card.</CardDescription>
            </CardHeader>
          </Card>
        </Preview>
      </>
    ),
    props: [
      {
        name: "size",
        type: '"default" | "sm"',
        default: '"default"',
        description: "On Card. Controls padding and gap.",
      },
      className,
    ],
  },
  {
    slug: "surface",
    title: "Surface",
    description: "A panel that sets the background for the controls inside it.",
    notes: [
      "The secondary and tertiary variants set `data-surface`; inputs, selects, tabs and other filled controls inside switch to the page fill with a visible border.",
    ],
    previews: (
      <>
        <Preview title="On the page" className="grid" onPage>
          <div className="grid max-w-sm gap-3 rounded-3xl border border-border bg-surface p-4">
            <ControlsDemo label="page" />
          </div>
        </Preview>
        <Preview
          title="Variants: default, secondary, tertiary"
          className="grid gap-4 md:grid-cols-2"
        >
          {(["default", "secondary", "tertiary"] as const).map((v) => (
            <Surface key={v} variant={v}>
              <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {v}
              </p>
              <ControlsDemo label={v} />
            </Surface>
          ))}
        </Preview>
        <Preview title="Card" className="grid max-w-sm">
          <CardDemo />
        </Preview>
        <Preview title="Dialog">
          <DialogDemo />
        </Preview>
        <Preview
          title="Override: surface on the control"
          className="grid gap-4 lg:grid-cols-2"
          onPage
        >
          <div className="grid gap-2">
            <p className="text-sm font-medium">
              surface="default" inside a Card
            </p>
            <CardDemo surface="default" />
          </div>
          <div className="grid gap-2">
            <p className="text-sm font-medium">surface="raised" on the page</p>
            <div className="rounded-3xl border border-border bg-surface p-6">
              <ControlsDemo surface="raised" label="forced" />
            </div>
          </div>
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "tertiary"',
        default: '"default"',
        description:
          "Panel fill: bg-surface with a border, bg-surface-secondary, or bg-surface-tertiary. Controls inside stay legible on all three.",
      },
      className,
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Displays a badge or a component that looks like a badge.",
    notes: [
      "Use `overlay` on top of images and media.",
      "Pass `accent` with `solid` or `soft` for tags and statuses in any colour.",
    ],
    previews: (
      <>
        <Preview title="Variants">
          <Badge>neutral</Badge>
          <Badge variant="outline">outline</Badge>
          <Badge variant="primary">primary</Badge>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#3548fe,#8f9bff)] p-3">
            <Badge variant="overlay">overlay</Badge>
          </div>
        </Preview>
        <Preview title="Accent: solid and soft" className="grid gap-3">
          {(["solid", "soft"] as const).map((v) => (
            <div key={v} className="flex flex-wrap gap-2">
              <Badge variant={v}>primary</Badge>
              {[
                ["#3548fe", "blue"],
                ["#16a34a", "green"],
                ["#f0c058", "amber"],
                ["#e11d48", "rose"],
                ["#e5e5e5", "light"],
              ].map(([c, name]) => (
                <Badge key={name} variant={v} accent={c}>
                  {name}
                </Badge>
              ))}
            </div>
          ))}
        </Preview>
        <Preview title="With icon and as a link">
          <Badge variant="outline">
            <IconInfoCircle aria-hidden /> Info
          </Badge>
          <Badge render={<a href="#top" />} variant="primary">
            Link
          </Badge>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "variant",
        type: '"neutral" | "outline" | "primary" | "overlay" | "solid" | "soft"',
        default: '"neutral"',
        description:
          "Visual style. solid fills with the accent and picks black or white text for contrast; soft uses the accent for the text on a tint of it.",
      },
      {
        name: "accent",
        type: "string",
        default: "var(--primary)",
        description: "Colour for the solid and soft variants. Any CSS colour.",
      },
      {
        name: "render",
        type: "ReactElement",
        description: "Render as another element, e.g. a link.",
      },
    ],
  },
  {
    slug: "chip",
    title: "Chip",
    description:
      "A compact label for filters and tags that can be toggled or removed.",
    notes: [
      "Pass `pressed` and `onPressedChange` to make it a toggle, or `onRemove` for a removable tag.",
    ],
    previews: (
      <>
        <Preview title="Static">
          <Chip>Design</Chip>
          <Chip disabled>Disabled</Chip>
        </Preview>
        <Preview title="Toggle">
          <ChipToggleDemo />
        </Preview>
        <Preview title="Removable">
          <ChipRemovableDemo />
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "pressed",
        type: "boolean",
        description: "When defined the chip is a toggle (aria-pressed).",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        description: "Called with the next state.",
      },
      {
        name: "onRemove",
        type: "() => void",
        description: "Shows a remove button after the label.",
      },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "An image element with a fallback for representing the user.",
    notes: ["Supports a status dot and stacked groups."],
    previews: (
      <>
        <Preview title="Sizes">
          <Avatar size="sm">
            <AvatarImage src={avatarSrc} alt="" />
            <AvatarFallback>RX</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={avatarSrc} alt="" />
            <AvatarFallback>RX</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src={avatarSrc} alt="" />
            <AvatarFallback>RX</AvatarFallback>
          </Avatar>
        </Preview>
        <Preview title="Fallback and badge">
          <Avatar>
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>CD</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </Preview>
        <Preview title="Group">
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src={avatarSrc} alt="" />
              <AvatarFallback>B</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>C</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        default: '"default"',
        description: "On Avatar: 28px, 36px, 48px.",
      },
    ],
  },
  {
    slug: "alert",
    title: "Alert",
    description: "Displays a callout for user attention.",
    previews: (
      <>
        <Preview title="Variants" className="grid max-w-xl gap-3">
          <Alert>
            <IconInfoCircle aria-hidden />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              You can add components with the CLI.
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <IconAlertTriangle aria-hidden />
            <AlertTitle>Storage almost full</AlertTitle>
            <AlertDescription>
              You have used 92% of your space.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <IconAlertCircle aria-hidden />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>
              Check your card details and retry.
            </AlertDescription>
          </Alert>
        </Preview>
        <Preview
          title="With action and without icon"
          className="grid max-w-xl gap-3"
        >
          <Alert>
            <AlertTitle>New version available</AlertTitle>
            <AlertDescription>
              Reload to get the latest changes.
            </AlertDescription>
            <AlertAction>
              <Button size="sm" variant="outline">
                Reload
              </Button>
            </AlertAction>
          </Alert>
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "warning" | "destructive"',
        default: '"default"',
        description: "Colour. Put an icon as the first child.",
      },
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    description:
      "Displays the path to the current resource using a hierarchy of links.",
    notes: ["`BreadcrumbLink` takes `render` for router links."],
    previews: (
      <>
        <Preview title="Default">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#top">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#top">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Preview>
        <Preview title="Collapsed">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#top">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Current</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Preview>
      </>
    ),
    props: [
      {
        name: "render",
        type: "ReactElement",
        description: "On BreadcrumbLink. Render as a router link.",
      },
    ],
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Pagination with page navigation, next and previous links.",
    previews: (
      <Preview title="Default" className="grid">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#top" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#top">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#top" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#top">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#top" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Preview>
    ),
    props: [
      {
        name: "isActive",
        type: "boolean",
        description:
          "On PaginationLink. Marks the current page (aria-current).",
      },
      {
        name: "text",
        type: "string",
        default: '"Previous" / "Next"',
        description: "On PaginationPrevious and PaginationNext.",
      },
    ],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    description: "A collection of links for navigating websites.",
    previews: (
      <Preview title="Default" className="min-h-72 items-start">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-80 gap-0.5">
                  {navLinks.map((l) => (
                    <NavigationMenuLink key={l.title} href="#top">
                      <span className="font-medium text-foreground">
                        {l.title}
                      </span>
                      <span className="font-normal">{l.text}</span>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-64 gap-0.5">
                  <NavigationMenuLink href="#top">Button</NavigationMenuLink>
                  <NavigationMenuLink href="#top">Tabs</NavigationMenuLink>
                  <NavigationMenuLink href="#top" active>
                    Navigation Menu
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#top" variant="bar" active>
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#top" variant="bar">
                Changelog
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Preview>
    ),
    props: [
      {
        name: "align",
        type: '"start" | "center" | "end"',
        default: '"start"',
        description: "On NavigationMenu. Popup alignment to the trigger.",
      },
      {
        name: "active",
        type: "boolean",
        description:
          "On NavigationMenuLink. Marks the current page; the highlight rests there.",
      },
      {
        name: "variant",
        type: '"panel" | "bar"',
        default: '"panel"',
        description:
          "On NavigationMenuLink. bar is a plain top-level link beside the triggers.",
      },
    ],
  },
  {
    slug: "table",
    title: "Table",
    description: "Displays rows of data in a table.",
    notes: [
      "`primary` sits in a grey tray with the body as a card; `secondary` is flat.",
    ],
    previews: (
      <>
        {(["primary", "secondary"] as const).map((variant) => (
          <Preview
            key={variant}
            title={variant === "primary" ? "Primary" : "Secondary"}
            className="block"
          >
            <Table variant={variant}>
              <TableCaption>Recent invoices</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="font-medium">{i.id}</TableCell>
                    <TableCell>
                      <Badge
                        variant={i.status === "Paid" ? "primary" : "neutral"}
                      >
                        {i.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{i.method}</TableCell>
                    <TableCell className="text-right">{i.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3}>Total</TableCell>
                  <TableCell className="text-right">$750.00</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </Preview>
        ))}
        <Preview title="Row selection" className="block">
          <TableSelectionDemo />
        </Preview>
        <Preview title="Rich cells" className="block">
          <TableRichCellsDemo />
        </Preview>
        <Preview title="Empty state" className="block">
          <TableEmptyDemo />
        </Preview>
        <Preview title="Pagination" className="block">
          <TablePaginationDemo />
        </Preview>
        <Preview title="Loading" className="block">
          <TableLoadingDemo />
        </Preview>
        <Preview title="Wide table" className="block">
          <TableWideDemo />
        </Preview>
        <Preview title="In a card" className="block">
          <TableCardDemo />
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary"',
        default: '"primary"',
        description: "Tray with a card body, or flat rows with header pills.",
      },
      className,
    ],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "Use to show a placeholder while content is loading.",
    notes: ["The pulse is off under reduced motion."],
    previews: (
      <Preview title="Default" className="flex items-center gap-4">
        <Skeleton className="size-12 rounded-full" />
        <div className="grid gap-2">
          <Skeleton className="h-4 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
      </Preview>
    ),
    props: [className],
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "An indicator that can be used to show a loading state.",
    notes: ["Size it with `size-*` and colour it with `text-*`."],
    previews: (
      <>
        <Preview title="Variants">
          <Spinner />
          <Spinner variant="ios" />
        </Preview>
        <Preview title="Sizes">
          <Spinner />
          <Spinner className="size-6" />
          <Spinner className="size-8 text-primary" />
          <Spinner variant="ios" />
          <Spinner variant="ios" className="size-6" />
          <Spinner variant="ios" className="size-8 text-primary" />
        </Preview>
        <Preview title="In a button">
          <Button disabled>
            <Spinner /> Saving
          </Button>
          <Button variant="outline" disabled>
            <Spinner variant="ios" /> Loading
          </Button>
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "ios"',
        default: '"default"',
        description: "Ring loader or 8-blade iOS activity indicator.",
      },
      className,
    ],
  },
  {
    slug: "progress",
    title: "Progress",
    description:
      "Displays an indicator showing the completion progress of a task.",
    previews: (
      <>
        <Preview title="Values" className="grid max-w-md gap-6">
          <Progress value={25} aria-label="Upload" />
          <Progress value={66}>
            <ProgressLabel>Exporting</ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={100} aria-label="Done" />
        </Preview>
        <Preview title="Indeterminate" className="grid max-w-md">
          <Progress value={null} aria-label="Working" />
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "value",
        type: "number | null",
        description: "0 to max. null is indeterminate.",
      },
      {
        name: "min / max",
        type: "number",
        description: "Bounds, 0 and 100 by default.",
      },
    ],
  },
  {
    slug: "separator",
    title: "Separator",
    description: "Visually or semantically separates content.",
    previews: (
      <Preview title="Orientation" className="grid max-w-sm gap-4">
        <div className="grid gap-1">
          <span className="font-medium text-sm">ortaui</span>
          <span className="text-muted-foreground text-sm font-medium">
            Quiet components.
          </span>
        </div>
        <Separator />
        <div className="flex h-5 items-center gap-4 text-sm font-medium">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Source</span>
          <Separator orientation="vertical" />
          <span>Changelog</span>
        </div>
      </Preview>
    ),
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Direction of the line.",
      },
    ],
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    description:
      "Augments native scroll functionality for custom, cross-browser styling.",
    notes: ["Scrollbars fade in on hover and while scrolling."],
    previews: (
      <>
        <Preview title="Vertical" className="block">
          <ScrollArea className="h-48 w-64 rounded-2xl border border-border">
            <div className="grid gap-2 p-4 text-sm font-medium">
              {Array.from({ length: 24 }, (_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static demo list
                <div key={i}>Release v1.{i}</div>
              ))}
            </div>
          </ScrollArea>
        </Preview>
        <Preview title="Horizontal" className="block">
          <ScrollArea className="w-72 rounded-2xl border border-border">
            <div className="flex w-max gap-3 p-4">
              {Array.from({ length: 10 }, (_, i) => (
                <Skeleton
                  // biome-ignore lint/suspicious/noArrayIndexKey: static demo list
                  key={i}
                  className="h-20 w-28 shrink-0"
                />
              ))}
            </div>
          </ScrollArea>
        </Preview>
      </>
    ),
    props: [className],
  },
  {
    slug: "kbd",
    title: "Kbd",
    description: "Displays textual user input from the keyboard.",
    previews: (
      <Preview title="Default">
        <Kbd>K</Kbd>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>P</Kbd>
        </KbdGroup>
        <span className="text-muted-foreground text-sm font-medium">
          Press <Kbd>Esc</Kbd> to close.
        </span>
      </Preview>
    ),
    props: [surfaceProp, className],
  },
  {
    slug: "empty",
    title: "Empty",
    description: "Displays an empty state.",
    previews: (
      <Preview title="Default" className="block">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconFolderOpen aria-hidden />
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>
              Create your first project to start designing.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex gap-2">
              <Button>Create project</Button>
              <Button variant="outline">Import</Button>
            </div>
          </EmptyContent>
        </Empty>
      </Preview>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "icon"',
        default: '"default"',
        description: "On EmptyMedia. icon puts the glyph in a round chip.",
      },
    ],
  },
  {
    slug: "item",
    title: "Item",
    description:
      "A versatile row for displaying content with media, title, description and actions.",
    notes: ["Render it as a link to get the hover fill."],
    previews: (
      <>
        <Preview title="Variants" className="grid max-w-lg gap-3">
          <Item>
            <ItemMedia variant="icon">
              <IconMail aria-hidden />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Default</ItemTitle>
              <ItemDescription>No border, no fill.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                Open
              </Button>
            </ItemActions>
          </Item>
          <Item variant="outline">
            <ItemMedia variant="image">
              {/* biome-ignore lint/performance/noImgElement: inline demo image */}
              <img src={sceneSrc} alt="" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Outline</ItemTitle>
              <ItemDescription>With an image.</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="muted" size="sm">
            <ItemContent>
              <ItemTitle>Muted, small</ItemTitle>
            </ItemContent>
          </Item>
        </Preview>
        <Preview title="Group and link" className="grid max-w-lg">
          <ItemGroup>
            <Item render={<a href="#top" />}>
              <ItemContent>
                <ItemTitle>As a link</ItemTitle>
                <ItemDescription>Hover for the fill.</ItemDescription>
              </ItemContent>
            </Item>
            <ItemSeparator />
            <Item render={<a href="#top" />}>
              <ItemContent>
                <ItemTitle>Another link</ItemTitle>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "variant",
        type: '"default" | "outline" | "muted"',
        default: '"default"',
        description: "Border and fill.",
      },
      {
        name: "size",
        type: '"default" | "sm"',
        default: '"default"',
        description: "Padding.",
      },
      {
        name: "render",
        type: "ReactElement",
        description: "Render as a link or another element.",
      },
      {
        name: "variant",
        type: '"default" | "icon" | "image"',
        description: "On ItemMedia.",
      },
    ],
  },
  {
    slug: "button-group",
    title: "Button Group",
    description:
      "A container that groups related buttons together with consistent styling.",
    notes: ["Use outline buttons; they carry the border that joins the group."],
    previews: (
      <>
        <Preview title="Horizontal">
          <ButtonGroup>
            <Button variant="outline">Left</Button>
            <Button variant="outline">Middle</Button>
            <Button variant="outline">Right</Button>
          </ButtonGroup>
          <ButtonGroup>
            <ButtonGroupText>Sort by</ButtonGroupText>
            <Button variant="outline">Newest</Button>
          </ButtonGroup>
        </Preview>
        <Preview title="With separator">
          <ButtonGroup>
            <Button variant="secondary" size="sm">
              Save
            </Button>
            <ButtonGroupSeparator />
            <Button variant="secondary" size="icon" aria-label="More">
              <IconSelector aria-hidden className="size-4" />
            </Button>
          </ButtonGroup>
        </Preview>
        <Preview title="Vertical">
          <ButtonGroup orientation="vertical">
            <Button variant="outline">Top</Button>
            <Button variant="outline">Middle</Button>
            <Button variant="outline">Bottom</Button>
          </ButtonGroup>
        </Preview>
      </>
    ),
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Direction of the group.",
      },
    ],
  },
  {
    slug: "input-group",
    title: "Input Group",
    description: "Add addons, buttons and helper content to inputs.",
    previews: (
      <>
        <Preview title="Addons" className="grid max-w-md gap-3">
          <InputGroup>
            <InputGroupAddon>
              <IconSearch aria-hidden />
            </InputGroupAddon>
            <InputGroupSeparator />
            <InputGroupInput placeholder="Search" aria-label="Search" />
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput placeholder="example.com" aria-label="Domain" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton variant="secondary">Go</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput
              placeholder="Disabled"
              aria-label="Disabled"
              disabled
            />
            <InputGroupAddon align="inline-end">
              <Kbd>K</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput
              placeholder="Invalid"
              aria-label="Invalid"
              aria-invalid
            />
          </InputGroup>
        </Preview>
        <Preview title="Inset label" className="grid max-w-md gap-3">
          <InputGroup>
            <InputGroupAddon>
              <IconUser aria-hidden />
            </InputGroupAddon>
            <InputGroupStack>
              <InputGroupLabel htmlFor="ig-username">Username</InputGroupLabel>
              <InputGroupInput id="ig-username" defaultValue="amirbaqian" />
            </InputGroupStack>
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <IconShieldCheck aria-hidden />
            </InputGroupAddon>
            <InputGroupStack>
              <InputGroupLabel htmlFor="ig-password">Password</InputGroupLabel>
              <InputGroupInput
                id="ig-password"
                type="password"
                defaultValue="hunter2hunter2"
              />
            </InputGroupStack>
          </InputGroup>
        </Preview>
        <Preview title="Textarea" className="grid max-w-md">
          <InputGroup>
            <InputGroupTextarea placeholder="Write a note" aria-label="Note" />
            <InputGroupAddon align="block-end">
              <InputGroupText>0 / 280</InputGroupText>
              <InputGroupButton variant="primary" className="ml-auto">
                Post
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "align",
        type: '"inline-start" | "inline-end" | "block-start" | "block-end"',
        default: '"inline-start"',
        description: "On InputGroupAddon.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "icon-xs" | "icon-sm"',
        default: '"xs"',
        description: "On InputGroupButton.",
      },
    ],
  },
  {
    slug: "input-otp",
    title: "Input OTP",
    description:
      "An accessible one-time password input with copy-paste support.",
    notes: ["Built on Base UI's OTP Field."],
    previews: (
      <>
        <Preview title="Six digits">
          <InputOTP length={6} aria-label="Code">
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
          </InputOTP>
        </Preview>
        <Preview title="Four digits, disabled and invalid">
          <InputOTP length={4} disabled aria-label="Disabled code">
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
          </InputOTP>
          <InputOTP length={4} defaultValue="12" aria-label="Invalid code">
            <InputOTPGroup>
              <InputOTPSlot aria-invalid />
              <InputOTPSlot aria-invalid />
              <InputOTPSlot aria-invalid />
              <InputOTPSlot aria-invalid />
            </InputOTPGroup>
          </InputOTP>
        </Preview>
      </>
    ),
    props: [
      surfaceProp,
      {
        name: "length",
        type: "number",
        description: "Number of slots. Render exactly that many InputOTPSlot.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or uncontrolled value.",
      },
      {
        name: "onValueComplete",
        type: "(value) => void",
        description: "Called when every slot is filled.",
      },
      {
        name: "validationType",
        type: '"numeric" | "alpha" | "alphanumeric" | "none"',
        description: "Allowed characters.",
      },
    ],
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    description: "Displays content within a desired ratio.",
    previews: (
      <Preview
        title="16 / 9 and 1 / 1"
        className="flex flex-wrap items-start gap-4"
      >
        <div className="w-64">
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-2xl">
            {/* biome-ignore lint/performance/noImgElement: inline demo image */}
            <img src={sceneSrc} alt="" className="size-full object-cover" />
          </AspectRatio>
        </div>
        <div className="w-32">
          <AspectRatio
            ratio={1}
            className="overflow-hidden rounded-2xl bg-surface-secondary"
          />
        </div>
      </Preview>
    ),
    props: [
      {
        name: "ratio",
        type: "number",
        description: "Width divided by height.",
      },
    ],
  },
];
