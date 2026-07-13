// export type taskStatus = "Done" | "Running" | "Pending" | "All"

// export type taskPriority = "Low" | "Medium" | "High"

export interface Task {
    userId: number
    title: string
    completed: boolean
    priority: string
}