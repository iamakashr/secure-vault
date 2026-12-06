import Button from "../../../components/ui/Button";
import IconBadge from "../../../components/ui/IconBadge";
import Avatar from "../../../components/ui/Avatar";

const variantStyles = {
  danger: {
    badge: "bg-danger/10 text-danger",
    iconColor: "text-danger",
  },
  info: {
    badge: "bg-bg-secondary text-text-dim",
    iconColor: "text-accent",
  },
  warning: {
    badge: "bg-warning/10 text-warning",
    iconColor: "text-warning",
  },
};

const PasswordIssueCard = ({
  title,
  count,
  Icon,
  variant = "danger",
  items = [],
  footerText,
  onChangeClick,
}) => {
  const styles = variantStyles[variant] || variantStyles.danger;

  return (
    <div className="col-span-4 border border-border bg-bg-tertiary p-6 rounded-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <IconBadge
              Icon={Icon}
              size={18}
              className={styles.iconColor}
              hoverable
            />
            <h2 className="text-lg font-semibold text-text">{title}</h2>
          </div>

          <span
            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-semibold ${styles.badge}`}>
            {count}
          </span>
        </div>

        <div className="divide-y divide-border-soft">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 py-3">
              <div className="flex items-center gap-3.5">
                <Avatar
                  name={item.name}
                  src={item.avatar}
                  size="sm"
                  color="accent"
                />
                <div>
                  <h4 className="text-sm font-semibold text-text">
                    {item.name}
                  </h4>
                  <p className="text-xs text-text-dim mt-0.5">
                    {item.username}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onChangeClick?.(item)}>
                Change
              </Button>
            </div>
          ))}
        </div>
      </div>

      {footerText && (
        <p className="text-xs text-text-dim leading-relaxed mt-5">
          {footerText}
        </p>
      )}
    </div>
  );
};

export default PasswordIssueCard;
