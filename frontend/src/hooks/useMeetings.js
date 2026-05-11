import { useState, useEffect, useCallback } from 'react';
import meetingService from '../services/meetingService';

export const useMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMeetings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await meetingService.getMeetings();
      // DRF might return { results: [...] } due to pagination
      setMeetings(data.results || data);
    } catch (err) {
      console.error('Failed to fetch meetings', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMeetings();
  }, [fetchMeetings]);

  return {
    meetings,
    loading,
    error,
    refreshMeetings: fetchMeetings,
  };
};

export const useMeeting = (id) => {
  const [meeting, setMeeting] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMeeting = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await meetingService.getMeeting(id);
      setMeeting(data);
    } catch (err) {
      console.error('Failed to fetch meeting', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchMeeting();
  }, [fetchMeeting]);

  return {
    meeting,
    loading,
    error,
    refreshMeeting: fetchMeeting,
  };
};
