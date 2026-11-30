import { IconSearch } from "@tabler/icons-react";
import type { SurfaceLook } from "@/registry/ortaui/lib/surface-look";
import { Badge } from "@/registry/ortaui/ui/badge";
import { Button } from "@/registry/ortaui/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ortaui/ui/card";
import { Chip } from "@/registry/ortaui/ui/chip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ortaui/ui/dialog";
import { Input } from "@/registry/ortaui/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/ortaui/ui/input-group";
import { Kbd } from "@/registry/ortaui/ui/kbd";
import { Progress } from "@/registry/ortaui/ui/progress";
import { SelectField } from "@/registry/ortaui/ui/select";
import { Switch } from "@/registry/ortaui/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ortaui/ui/tabs";
import { Textarea } from "@/registry/ortaui/ui/textarea";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/ortaui/ui/toggle-group";

const options = [
  { value: "landing", label: "Landing" },
  { value: "pricing", label: "Pricing" },
];

/** The same set of filled controls; `surface` is forwarded to each when given. */
export function ControlsDemo({
  surface,
  label = "x",
}: {
  surface?: SurfaceLook;
  label?: string;
}) {
  return (
    <div className="grid gap-3">
      <Input
        surface={surface}
        placeholder="Input"
        aria-label={`${label} input`}
      />
      <InputGroup surface={surface}>
        <InputGroupAddon>
          <IconSearch aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          placeholder="Input group"
          aria-label={`${label} group`}
        />
      </InputGroup>
      <Textarea
        surface={surface}
        placeholder="Textarea"
        aria-label={`${label} textarea`}
        className="min-h-14"
      />
      <div className="flex flex-wrap items-center gap-3">
        <SelectField
          surface={surface}
          label="Category"
          options={options}
          defaultValue="landing"
          aria-label={`${label} select`}
        />
        <Button variant="secondary" surface={surface}>
          Secondary
        </Button>
        <Switch aria-label={`${label} switch`} />
      </div>
      <Tabs defaultValue="a">
        <TabsList surface={surface}>
          <TabsTrigger value="a">Overview</TabsTrigger>
          <TabsTrigger value="b">Activity</TabsTrigger>
          <TabsTrigger value="c">Settings</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap items-center gap-3">
        <ToggleGroup defaultValue={["x"]} surface={surface}>
          <ToggleGroupItem value="x">Day</ToggleGroupItem>
          <ToggleGroupItem value="y">Week</ToggleGroupItem>
        </ToggleGroup>
        <Chip surface={surface}>Chip</Chip>
        <Badge surface={surface}>Badge</Badge>
        <Kbd surface={surface}>⌘K</Kbd>
      </div>
      <Progress value={60} surface={surface} aria-label={`${label} progress`} />
    </div>
  );
}

/** Controls on the page, in a Card, and in a Dialog. */
export function CardDemo({ surface }: { surface?: SurfaceLook }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card</CardTitle>
        <CardDescription>Sets data-surface.</CardDescription>
      </CardHeader>
      <CardContent>
        <ControlsDemo surface={surface} label="card" />
      </CardContent>
    </Card>
  );
}

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog</DialogTitle>
          <DialogDescription>
            Dialog content sets data-surface.
          </DialogDescription>
        </DialogHeader>
        <ControlsDemo label="dialog" />
      </DialogContent>
    </Dialog>
  );
}
