import React, { useEffect, useState } from "react";
import { createMeeting, getMeetings } from "../../services/meetingService";
import { Link } from "react-router-dom"

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [meetingName, setMeetingName] = useState("");
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMeetings = async () => {
      try {
        const data = await getMeetings();
        setMeetings(data.meetings || []);
      } catch (err) {
        setError(err.message || "Failed to load meetings");
      } finally {
        setLoading(false);
      }
    };

    loadMeetings();
  }, []);

  const handleCreateMeeting = async (event) => {
    event.preventDefault();

    if (!meetingName.trim()) {
      setError("Meeting name is required");
      return;
    }

    setCreating(true);
    setError("");

    try {
      const data = await createMeeting({
        meeting_name: meetingName,
      });

      setMeetings((currentMeetings) => [data.meeting, ...currentMeetings]);
      setMeetingName("");
      setIsModalOpen(false);
    } catch (err) {
      setError(err.message || "Failed to create meeting");
    } finally {
      setCreating(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <button
            type="button"
            onClick={() => {
              setError("");
              setIsModalOpen(true);
            }}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            New Meeting
          </button>
        </div>

        {error && (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
            {error}
          </p>
        )}

        <section className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold">Meetings</h2>

          {loading ? (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Loading meetings...
            </p>
          ) : meetings.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              No meetings created yet.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
              {meetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-medium">{meeting.meeting_name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Meeting ID: {meeting.meeting_id}
                    </p>
                  </div>
                  <div>
                    <Link to={`/call/${meeting.meeting_id}`} className="border border-white py-2 px-4 rounded-[5px] hover:bg-white hover:text-black cursor-pointer">join now</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">Create Meeting</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-2xl leading-none text-gray-500 hover:text-gray-900 dark:hover:text-white"
                aria-label="Close modal"
              >
                X
              </button>
            </div>

            <form className="mt-5 space-y-4" onSubmit={handleCreateMeeting}>
              <label className="block text-sm font-medium">
                Meeting Name
                <input
                  type="text"
                  value={meetingName}
                  onChange={(event) => setMeetingName(event.target.value)}
                  className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                  placeholder="Enter meeting name"
                />
              </label>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {creating ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
