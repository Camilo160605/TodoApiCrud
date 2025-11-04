export interface Todo {
    code:     number;
    data:     Datum[];
    messages: any[];
}

export interface Datum {
    id:          number;
    title:       string;
    description: null | string;
    isCompleted: boolean;
    priority:    number;
    dueAt:       null;
    createdAt:   Date;
    updatedAt:   Date;
}
