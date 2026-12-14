import { Shield, TriangleAlert, Repeat, Clock, ArrowRight } from "lucide-react";

const notificationStyles = {
  breach: {
    Icon: Shield,
    border: "border-l-danger",
    hoverBorder: "hover:border-danger",
    iconBg: "bg-danger-soft",
    iconColor: "text-danger-text",
  },

  weak: {
    Icon: TriangleAlert,
    border: "border-l-warning",
    hoverBorder: "hover:border-warning",
    iconBg: "bg-warning-soft",
    iconColor: "text-warning-text",
  },

  reused: {
    Icon: Repeat,
    border: "border-l-warning",
    hoverBorder: "hover:border-warning",
    iconBg: "bg-warning-soft",
    iconColor: "text-warning-text",
  },

  old: {
    Icon: Clock,
    border: "border-l-accent",
    hoverBorder: "hover:border-accent",
    iconBg: "bg-accent-soft",
    iconColor: "text-accent-text",
  },
};


const NotificationItem = ({ notification }) => {
  const style =
    notificationStyles[notification.type] || notificationStyles.weak;

  const { Icon } = style;

  return (
    <button
      type="button"
      className={`group flex h-15 w-full shrink-0 items-center gap-2 rounded-2xl border border-border border-l-4 ${style.border} ${style.hoverBorder} bg-bg-secondary px-3 py-1 text-left transition-colors hover:bg-bg-secondary`}>
      {/* Icon */}
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}>
        <Icon size={17} className={style.iconColor} />
      </div>

      {/* Notification Text */}
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semi-bold text-text">
          {notification.title}
        </h4>

        <p className="truncate text-xs text-text-dim">{notification.message}</p>
      </div>

      {/* Arrow */}
      <ArrowRight
        size={17}
        className="shrink-0 text-text-dim transition-transform group-hover:translate-x-1"
      />
    </button>
  );
};

export default NotificationItem;
