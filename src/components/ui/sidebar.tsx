
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

const sidebarVariants = cva(
  "fixed inset-y-0 z-50 flex flex-col bg-white shadow-lg transition-transform duration-300 ease-in-out dark:bg-gray-950",
  {
    variants: {
      side: {
        left: "left-0 border-r",
        right: "right-0 border-l",
      },
      size: {
        sm: "w-64",
        default: "w-80",
        lg: "w-96",
        xl: "w-[30rem]",
        full: "w-full",
      },
      open: {
        true: "translate-x-0",
        false: "",
      },
    },
    defaultVariants: {
      side: "left",
      size: "default",
      open: false,
    },
    compoundVariants: [
      {
        side: "left",
        open: false,
        className: "-translate-x-full",
      },
      {
        side: "right",
        open: false,
        className: "translate-x-full",
      },
    ],
  }
);

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof sidebarVariants> & {
      onClose?: () => void;
      closeOnClickOutside?: boolean;
      showCloseButton?: boolean;
      closeButtonLabel?: string;
      closeButtonPosition?: "top-left" | "top-right";
      overlayClassName?: string;
      withOverlay?: boolean;
    }
>(
  (
    {
      className,
      side = "left",
      size = "default",
      open = false,
      onClose,
      closeOnClickOutside = true,
      showCloseButton = true,
      closeButtonLabel = "Close",
      closeButtonPosition = "top-right",
      overlayClassName,
      withOverlay = true,
      children,
      ...props
    },
    ref
  ) => {
    const { isMobile } = useIsMobile();
    const [isClosing, setIsClosing] = React.useState(false);

    const handleClose = React.useCallback(() => {
      if (onClose) {
        setIsClosing(true);
        setTimeout(() => {
          onClose();
          setIsClosing(false);
        }, 300);
      }
    }, [onClose]);

    React.useEffect(() => {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape" && open) {
          handleClose();
        }
      };

      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }, [open, handleClose]);

    React.useEffect(() => {
      if (open) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [open]);

    const closeButtonClasses = cn(
      "absolute p-2 rounded-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-700",
      closeButtonPosition === "top-left"
        ? side === "left"
          ? "right-4 top-4 -mr-12"
          : "left-4 top-4 -ml-12"
        : side === "left"
        ? "right-4 top-4"
        : "left-4 top-4"
    );

    return (
      <>
        {withOverlay && open && (
          <div
            className={cn(
              "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm dark:bg-black/60",
              isClosing && "animate-out fade-out",
              overlayClassName
            )}
            onClick={closeOnClickOutside ? handleClose : undefined}
            aria-hidden="true"
          />
        )}
        <div
          ref={ref}
          className={cn(
            sidebarVariants({ side, size, open }),
            isClosing && side === "left" && "-translate-x-full",
            isClosing && side === "right" && "translate-x-full",
            className
          )}
          {...props}
        >
          {showCloseButton && (
            <button
              onClick={handleClose}
              className={closeButtonClasses}
              aria-label={closeButtonLabel}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">{closeButtonLabel}</span>
            </button>
          )}
          {children}
        </div>
      </>
    );
  }
);

Sidebar.displayName = "Sidebar";

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("border-b border-gray-200 px-6 py-4 dark:border-gray-800", className)}
    {...props}
  />
));

SidebarHeader.displayName = "SidebarHeader";

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "border-t border-gray-200 px-6 py-4 dark:border-gray-800",
      className
    )}
    {...props}
  />
));

SidebarFooter.displayName = "SidebarFooter";

const SidebarBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex-1 overflow-auto px-6 py-4", className)}
    {...props}
  />
));

SidebarBody.displayName = "SidebarBody";

export { Sidebar, SidebarHeader, SidebarBody, SidebarFooter };
