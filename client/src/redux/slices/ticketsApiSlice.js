import { apiSlice } from './apiSlice';

const TICKETS_URL = '/api/tickets';

export const ticketsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getMyTickets: builder.query({
            query: () => ({
                url: `${TICKETS_URL}/my-tickets`,
            }),
            providesTags: ['Ticket'],
            keepUnusedDataFor: 5,
        }),
        createTicket: builder.mutation({
            query: (data) => ({
                url: TICKETS_URL,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Ticket'],
        }),
        getTickets: builder.query({
            query: () => ({
                url: TICKETS_URL,
            }),
            providesTags: ['Ticket'],
            keepUnusedDataFor: 5,
        }),
        updateTicket: builder.mutation({
            query: (data) => ({
                url: `${TICKETS_URL}/${data.ticketId}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Ticket'],
        }),
    }),
});

export const {
    useGetMyTicketsQuery,
    useCreateTicketMutation,
    useGetTicketsQuery,
    useUpdateTicketMutation,
} = ticketsApiSlice;
