import { Button } from "@/components/ui/button";
import { Form, FormField } from "@/components/ui/form/form";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";
import {
  createLink,
  createLinkInputSchema,
  type createLinkInput,
} from "../api/create-link";
import { toast } from "sonner";
import { getDomainName } from "@/utils/url-util";

type CreateLinkDialogProps = {
  children: React.ReactNode;
  onSuccess: () => void | Promise<void>;
};

export const CreateLinkDialog = ({
  children: trigger,
  onSuccess,
}: CreateLinkDialogProps) => {
  const [open, setOpen] = useState(false);

  const onSubmit = async (data: createLinkInput) => {
    try {
      const payload = {
        ...data,
        title: data.title || getDomainName(data.url),
      };

      await createLink(payload);
      await onSuccess();

      toast.success("Short link created");

      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create link");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>Create a short link</DialogTitle>
          <DialogDescription className="mt-2">
            Add a title and description to find this link later.
          </DialogDescription>
        </div>
        <Form
          className="grid gap-5"
          schema={createLinkInputSchema}
          onSubmit={onSubmit}
        >
          {({ register, errors, state }) => (
            <>
              <FormField label="Destination URL" error={errors.url}>
                <Input
                  type="url"
                  placeholder="https://example.com"
                  {...register("url")}
                />
              </FormField>
              <FormField label="Title (optional)" error={errors.title}>
                <Input
                  placeholder="Defaults to the domain name"
                  {...register("title")}
                />
              </FormField>
              <FormField
                label="Description (optional)"
                error={errors.description}
              >
                <textarea
                  placeholder="Add a short description"
                  className="min-h-24 resize-y rounded-lg border border-input p-3 text-base focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/15 focus-visible:outline-none md:text-sm"
                  {...register("description")}
                />
              </FormField>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={state.isSubmitting}>
                  {state.isSubmitting ? "Creating…" : "Create link"}
                </Button>
              </div>
            </>
          )}
        </Form>
      </DialogContent>
    </Dialog>
  );
};
