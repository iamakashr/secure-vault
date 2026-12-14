import NotificationEmptyState from "./NotificationEmptyState";
import { notificationData } from "../../data/notificationData.js";
import NotificationItem from "./NotificationItem.jsx";
import { ArrowRight } from "lucide-react";

const NotificationDropdown = () => {
  return (
    <div className=" flex flex-col absolute right-0 top-full z-50 mt-2 w-85 h-97 rounded-xl border border-border-intense bg-bg-tertiary shadow-xl">
      <div className="border-b border-border-intense p-4">
        <h3 className="text-sm font-bold text-text">Notifications</h3>
      </div>

      <div className=" flex flex-1 flex-col gap-2 overflow-y-auto scrollbar-hidden p-2">
        {notificationData.length === 0 ? (
          <NotificationEmptyState />
        ) : (
          notificationData.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))
        )}
      </div>
      <div className="mt-auto border-t border-border-intense" />
      <div className=" flex items-center justify-center gap-2 p-4  text-sm font-bold text-accent hover:text-text hover:underline hover:bg-bg-secondary hover:border-transparent hover:rounded-b-xl">
        <h3>Open Security</h3>
        <ArrowRight size={13} strokeWidth={2.5} />
      </div>
    </div>
  );
};

export default NotificationDropdown;
