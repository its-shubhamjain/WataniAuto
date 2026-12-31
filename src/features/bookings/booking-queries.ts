import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import type { DocumentStatuses } from '@/domain/booking';
import type { CarModel } from '@/features/catalogue/catalogue-repository';
import { useSession } from '@/features/session/session-provider';

import { bookingRepository, type Booking, type CancelReason } from './booking-repository';

const listKey = ['bookings'];

export function useMyBookings() {
  const session = useSession();
  const userId = session.status === 'signedIn' ? session.user.id : undefined;
  return useQuery({
    // The user id is part of the key, so one account never sees another's cached bookings.
    queryKey: [...listKey, userId],
    queryFn: () => bookingRepository.getMine(userId ?? ''),
    enabled: userId !== undefined,
  });
}

type LiveBooking =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; booking: Booking | null; documents: DocumentStatuses };

/** Stays open while the screen shows, so a decision by staff appears without a refresh. */
export function useLiveBooking(id: string): LiveBooking {
  const [booking, setBooking] = useState<Booking | null>();
  const [documents, setDocuments] = useState<DocumentStatuses>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onError = () => setFailed(true);
    const stopBooking = bookingRepository.subscribe(id, setBooking, onError);
    const stopDocuments = bookingRepository.subscribeToDocuments(id, setDocuments, onError);
    return () => {
      stopBooking();
      stopDocuments();
    };
  }, [id]);

  if (failed) return { status: 'error' };
  if (booking === undefined || documents === undefined) return { status: 'loading' };
  return { status: 'ready', booking, documents };
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (model: CarModel) => bookingRepository.create(model),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: listKey }),
  });
}

export function useCancelBooking(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reason: CancelReason) => bookingRepository.cancel(id, reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: listKey }),
  });
}
