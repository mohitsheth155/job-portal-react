import { useContext } from "react";
import { SaveJobContext } from "../context/SavedJobsContext";

export const useSaveJobs = () => {

    const context = useContext(SaveJobContext)
    if (!context) {
        throw new Error('useSavedJobs must be used within SavedJobsProvider')
    }

    return context
}