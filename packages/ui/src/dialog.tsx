import { Dialog as DialogPrimitive } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";

const Dialog = () => (
  <DialogPrimitive.Root>
    <DialogPrimitive.Trigger asChild>
      <button className="inline-flex items-center justify-center rounded px-4 text-sm font-medium h-9 select-none bg-violet-100 text-violet-900 hover:bg-gray-200  focus-visible:outline-2 focus-visible:outline-violet-300 focus-visible:outline-offset-1">
        Edit profile
      </button>
    </DialogPrimitive.Trigger>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 bg-black/60 animate-in fade-in-0 duration-150" />
      <DialogPrimitive.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md max-h-[85vh] bg-white rounded-md shadow-lg p-6 animate-in fade-in-0 zoom-in-95 duration-150 focus:outline-none">
        <DialogPrimitive.Title className="text-lg font-medium text-gray-900 m-0">
          Edit profile
        </DialogPrimitive.Title>
        <DialogPrimitive.Description className="text-sm text-gray-600 mt-2 mb-5 leading-relaxed">
          Make changes to your profile here. Click save when you&apos;re done.
        </DialogPrimitive.Description>
        <fieldset className="flex gap-5 items-center mb-4">
          <label className="text-sm text-violet-600 w-20 text-right" htmlFor="name">
            Name
          </label>
          <input
            className="flex-1 inline-flex items-center justify-center rounded px-2.5 text-sm text-violet-600 shadow-sm border border-violet-300 h-9 focus:shadow-md focus:border-violet-400"
            id="name"
            defaultValue="Pedro Duarte"
          />
        </fieldset>
        <fieldset className="flex gap-5 items-center mb-4">
          <label className="text-sm text-violet-600 w-20 text-right" htmlFor="username">
            Username
          </label>
          <input
            className="flex-1 inline-flex items-center justify-center rounded px-2.5 text-sm text-violet-600 shadow-sm border border-violet-300 h-9 focus:shadow-md focus:border-violet-400"
            id="username"
            defaultValue="@peduarte"
          />
        </fieldset>
        <div className="flex mt-6 justify-end">
          <DialogPrimitive.Close asChild>
            <button className="inline-flex items-center justify-center rounded px-4 text-sm font-medium h-9 select-none bg-green-100 text-green-700 hover:bg-green-200  focus-visible:outline-2 focus-visible:outline-green-300 focus-visible:outline-offset-1">
              Save changes
            </button>
          </DialogPrimitive.Close>
        </div>
        <DialogPrimitive.Close asChild>
          <button
            className="absolute top-2.5 right-2.5 inline-flex items-center justify-center rounded-full h-6 w-6 text-violet-600 bg-gray-200 hover:bg-violet-100 focus:shadow-md focus:shadow-violet-300"
            aria-label="Close"
          >
            <Cross2Icon />
          </button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
);

export default Dialog;
