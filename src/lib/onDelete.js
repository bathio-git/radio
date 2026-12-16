export default async function onDelete(
    recordId,
    records,
    setRecords,
    setFetchRecords,
    setUserRecords,
    setAllRecords
) {
    // Optimistically update UI
    const updatedRecords = records.filter(record => record._id !== recordId);
    setRecords(updatedRecords);

    const mixId = recordId;

    // Helper to filter out the deleted record
    const filterOut = arr => arr ? arr.filter(record => record._id !== recordId) : arr;

    try {
        const response = await fetch('/api/deleteMix', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mixId })
        });
        if (response.ok) {
            setFetchRecords(prev => prev + 1);
            setUserRecords(filterOut);
            setAllRecords(filterOut);
        } else {
            const data = await response.json().catch(() => ({}));
            console.error(`Failed to delete mix: ${data.error || response.statusText}`);
            setRecords(records); // revert UI if deletion failed
            alert('Failed to delete record');
        }
    } catch (error) {
        console.error(`Failed to delete mix: ${error}`);
        setRecords(records);
        alert('Failed to delete record');
    }
}