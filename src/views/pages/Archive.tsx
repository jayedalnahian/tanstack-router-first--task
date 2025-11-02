import { MdDelete, MdEmail } from "react-icons/md";
import "../../styles/archive.css";
import { useState } from "react";

export default function Archive() {
  type Email = {
    id: number;
    sender: string;
    subject: string;
    body?: string;
    date?: string;
    read: boolean;
    selected: boolean;
  };

  const [emails, setEmails] = useState<Email[]>([
    {
      id: 1,
      sender: "support@github.com",
      subject: "Your GitHub password was changed successfully",
      body: "Hi Nahian, your GitHub account password was successfully updated. If you didn’t make this change, please reset your password immediately.",
      date: "2025-11-01 09:45 AM",
      read: true,
      selected: true,
    },
    {
      id: 2,
      sender: "team@programminghero.com",
      subject: "Welcome to the Web Development Course!",
      body: "Congratulations Nahian! You’re officially enrolled in the Programming Hero Web Development course. Let’s start coding!",
      date: "2025-11-01 10:15 AM",
      read: false,
      selected: false,
    },
    {
      id: 3,
      sender: "jobs@remote.io",
      subject: "We found new MERN Stack Developer jobs for you",
      body: "Hi Nahian, we’ve found 5 new MERN Stack Developer jobs that match your skills and preferences. Click below to view them.",
      date: "2025-11-01 11:30 AM",
      read: false,
      selected: false,
    },
    {
      id: 4,
      sender: "no-reply@stripe.com",
      subject: "Your payment of $25 has been received",
      body: "Thanks for your payment. Your Stripe subscription is now active. You can view your invoice in your dashboard.",
      date: "2025-10-31 08:10 PM",
      read: true,
      selected: false,
    },
    {
      id: 5,
      sender: "newsletter@freecodecamp.org",
      subject: "How to build a full-stack app with React and Node.js",
      body: "In this week’s tutorial, we’ll guide you through building a complete app using React, Express, and MongoDB. Don’t miss it!",
      date: "2025-10-31 07:00 PM",
      read: false,
      selected: false,
    },
    {
      id: 6,
      sender: "updates@linkedin.com",
      subject: "You appeared in 7 searches this week",
      body: "Hi Nahian, you’ve appeared in 7 searches this week. Keep your profile updated to get more visibility from recruiters.",
      date: "2025-10-30 04:20 PM",
      read: true,
      selected: false,
    },
    {
      id: 7,
      sender: "team@openai.com",
      subject: "Introducing GPT-5: Your smarter coding assistant",
      body: "GPT-5 can now help you write, test, and optimize your code even faster. Try the latest features in ChatGPT today.",
      date: "2025-10-29 03:30 PM",
      read: false,
      selected: false,
    },
    {
      id: 8,
      sender: "info@travelnow.com",
      subject: "Your flight booking confirmation to Bali",
      body: "Hi Nahian, your flight to Bali has been confirmed. Check-in opens 24 hours before your departure.",
      date: "2025-10-28 06:00 PM",
      read: true,
      selected: false,
    },
    {
      id: 9,
      sender: "no-reply@google.com",
      subject: "Security Alert: New login from Windows",
      body: "A new sign-in to your Google account was detected from a Windows device. Was this you?",
      date: "2025-10-28 09:30 AM",
      read: false,
      selected: false,
    },
    {
      id: 10,
      sender: "notifications@facebook.com",
      subject: "You have 3 new friend requests",
      body: "See who wants to connect with you on Facebook. Don’t leave your friends waiting!",
      date: "2025-10-27 10:00 PM",
      read: true,
      selected: false,
    },
  ]);

  const selecteCount = emails.filter((e) => e.selected).length;
  const allSelected = emails.length === selecteCount;

  const handleSelectAll = (): void => {
    const newArray = emails.map((e) => ({
      ...e,
      selected: !allSelected,
    }));

    setEmails(newArray);
  };

  const handleSelect = (selectedEmail: Email) => {
    const newArray = emails.map((email) =>
      email.id === selectedEmail.id
        ? { ...email, selected: !email.selected }
        : email
    );
    setEmails(newArray);
  };

  return (
    <div className="archive">
      <div className="archive-title">
        <h4>Inbox</h4>
      </div>

      <div>
        <table className="archive-table archive-table-text">
          <thead>
            <tr>
              <th>
                <input
                  onChange={handleSelectAll}
                  checked={allSelected}
                  className="archive-table-checkbox"
                  type="checkbox"
                />
              </th>
              <th className="archive-table-text">Email Selected 12</th>
              <th>
                <MdEmail /> <span>Mark as read</span>
              </th>
              <th>
                <MdDelete />
                <span>Archive</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {emails.map((email) => (
              <tr key={email.id}>
                <td>
                  <input
                    onChange={() => handleSelect(email)}
                    className="archive-table-checkbox"
                    type="checkbox"
                    checked={email.selected}
                  />
                </td>
                <td>{email.subject}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
