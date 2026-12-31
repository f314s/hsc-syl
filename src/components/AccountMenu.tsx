'use client';

// Header account chip: shows the signed-in username and a log-out button.
// The username arrives from the server (session read in app/page.tsx), so no
// SessionProvider is needed; signOut() only hits the Auth.js endpoint.
import { signOut } from 'next-auth/react';

export interface AccountMenuProps {
  username: string;
}

export function AccountMenu({ username }: AccountMenuProps) {
  return (
    <div className="account">
      <span className="account-name" title={`Signed in as ${username}`}>
        👤 {username}
      </span>
      <button
        type="button"
        className="account-logout"
        onClick={() => signOut({ callbackUrl: '/login' })}
      >
        Log out
      </button>
    </div>
  );
}