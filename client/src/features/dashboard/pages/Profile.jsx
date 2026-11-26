import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";

const Profile = () => {
  return (
    <div data-hide-scrollbar className="bg-bg text-text p-2">
      <div className="max-w-300 mx-auto">
        <header className="mb-7">
          <h1 className="text-[28px] font-bold tracking-tight text-text leading-tight">
            Profile
          </h1>
          <p className="text-sm text-text-dim mt-1">
            Your details and master password.
          </p>
        </header>

        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-7 flex flex-col gap-6">
            <section className="bg-bg-tertiary border border-border rounded-2xl p-6 flex items-center gap-4">
              <Avatar
                name="Jordan Blake"
                size="lg"
                color="blue"
                className="h-17 w-17 rounded-3xl text-lg"
              />

              <div className="flex flex-col">
                <h2 className="text-lg font-semibold text-text leading-snug">
                  Jordan Blake
                </h2>
                <p className="text-sm text-text-dim">
                  jordan.blake@company.com
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-success-soft text-success-text">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Email verified
                  </span>

                  <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-bg-secondary text-text-dim border border-border-soft">
                    Free plan
                  </span>
                </div>
              </div>
            </section>

            <section className="bg-bg-tertiary border border-border rounded-2xl p-6">
              <h3 className="text-base font-semibold text-text mb-5">
                Personal information
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-dim">
                    Full name
                  </label>
                  <input
                    type="text"
                    defaultValue="Jordan Blake"
                    className="w-full bg-bg  border border-border rounded-xl px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-dim">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="jordan.blake@company.com"
                    className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <Button variant="primary" size="md">
                Save changes
              </Button>
            </section>

            <section className="bg-bg-tertiary border border-border rounded-2xl p-6">
              <h3 className="text-base font-semibold text-text">
                Master password
              </h3>
              <p className="text-xs text-text-dim mt-1 mb-5">
                Use at least 12 characters. It encrypts your vault and
                can&apos;t be reset.
              </p>

              <div className="flex flex-col gap-2 mb-4">
                <label className="text-xs font-medium text-text-dim">
                  Current master password
                </label>
                <input
                  type="password"
                  className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-dim">
                    New master password
                  </label>
                  <input
                    type="password"
                    className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-text-dim">
                    Confirm password
                  </label>
                  <input
                    type="password"
                    className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <Button variant="primary" size="md">
                Change master password
              </Button>
            </section>
          </div>

          <div className="col-span-5">
            <section className="bg-bg-tertiary border border-border rounded-2xl p-6">
              <h3 className="text-base font-semibold text-text mb-5">
                Storage
              </h3>

              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-text-dim">Plan</span>
                <span className="font-semibold text-text">Free</span>
              </div>

              <div className="flex items-center justify-between text-sm mb-3.5">
                <span className="text-text-dim">Items used</span>
                <span className="font-semibold text-text">34 of 50</span>
              </div>

              <div className="w-full h-1.5 bg-bg-secondary rounded-full overflow-hidden mb-6">
                <div className="h-full w-[68%] bg-accent rounded-full" />
              </div>

              <Button variant="outline" size="md" className="w-full">
                <svg
                  className="w-4 h-4 text-text-dim"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Log out
              </Button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
