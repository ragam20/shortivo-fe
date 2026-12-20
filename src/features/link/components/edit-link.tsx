import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { paths } from "@/config/paths";
import { useNavigate, useParams, Link } from "react-router";
import { Button } from "@/components/ui/button";
import { useLink } from "../hooks/use-link";
import { toast } from "sonner";
import {
  updateLink,
  updateLinkSchema,
  type updateLinkInput,
} from "../api/update-link";
import { Form, FormField } from "@/components/ui/form/form";

export const EditLink = () => {
  const navigate = useNavigate();
  const { linkId } = useParams();
  const currentLink = useLink(linkId);

  const handleBackToLinkList = () => {
    navigate(paths.app.links.getHref());
  };

  const handleUpdateLink = async (data: updateLinkInput) => {
    try {
      await updateLink(data, linkId!);

      toast.success("Changes saved");

      handleBackToLinkList();
    } catch {
      toast.error("Couldn’t save changes. Try again.");
    }
  };

  return (
    <>
      <div className="panel mx-auto max-w-2xl p-5 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to={paths.app.links.getHref()}>Links</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Edit link</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <h1 className="page-title">Edit link</h1>
          </div>

          {currentLink === null ? (
            <p role="alert">
              Couldn’t load this link. Return to Links and try again.
            </p>
          ) : !currentLink ? (
            <p role="status">Loading link…</p>
          ) : (
            <Form
              key={linkId}
              schema={updateLinkSchema}
              className="flex flex-col gap-5"
              onSubmit={handleUpdateLink}
            >
              {({ register, errors, state }) => {
                return (
                  <>
                    <FormField label="Destination URL">
                      <Input
                        id="edit-link-original-url"
                        value={currentLink.originalURL ?? ""}
                        readOnly
                        className="bg-muted text-muted-foreground"
                      />
                    </FormField>

                    <FormField label="Short URL">
                      <Input
                        id="edit-link-short-url"
                        value={currentLink.shortURL ?? ""}
                        readOnly
                        className="bg-muted text-muted-foreground"
                      />
                    </FormField>

                    <FormField label="Title" error={errors.title}>
                      <Input
                        id="edit-link-title"
                        defaultValue={currentLink.title ?? ""}
                        placeholder="Link title"
                        {...register("title")}
                      />
                    </FormField>

                    <FormField label="Description">
                      <textarea
                        id="edit-link-description"
                        defaultValue={currentLink.description ?? ""}
                        placeholder="Add a short description"
                        className="min-h-24 resize-y rounded-lg border border-input p-3 text-base focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/15 focus-visible:outline-none md:text-sm"
                        {...register("description")}
                      />
                    </FormField>
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleBackToLinkList}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" disabled={state.isSubmitting}>
                        {state.isSubmitting ? "Saving…" : "Save changes"}
                      </Button>
                    </div>
                  </>
                );
              }}
            </Form>
          )}
        </div>
      </div>
    </>
  );
};
