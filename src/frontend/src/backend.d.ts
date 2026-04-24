import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    id: bigint;
    interest: string;
    name: string;
    role: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface Event {
    id: bigint;
    title: string;
    date: string;
    description: string;
    imageUrl?: string;
    category: string;
    location: string;
    eventType: string;
}
export interface backendInterface {
    addEvent(newEvent: {
        title: string;
        date: string;
        description: string;
        imageUrl?: string;
        category: string;
        location: string;
        eventType: string;
    }): Promise<bigint>;
    getAllEvents(): Promise<Array<Event>>;
    getOfflineEvents(): Promise<Array<Event>>;
    getOnlineEvents(): Promise<Array<Event>>;
    getSubmissions(): Promise<Array<Submission>>;
    submitJoinRequest(name: string, email: string, role: string, interest: string, message: string): Promise<bigint>;
}
