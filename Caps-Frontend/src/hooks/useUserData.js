import { useState, useEffect, useCallback } from 'react';
import { doc, getDoc, collection, query, getDocs, limit, getFirestore } from 'firebase/firestore';
import { app } from '../utils/firebaseConfig';

const db = getFirestore(app);

const useUserData = (userId) => {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUserData = useCallback(async () => {
        if (!userId) {
            setLoading(false);
            setUserData(null);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Fetch the user document
            const userDocRef = doc(db, 'users', userId);
            const userDocSnap = await getDoc(userDocRef);

            let combinedData = {};

            if (userDocSnap.exists()) {
                combinedData = { ...userDocSnap.data() };
            } else {
                console.log('No such user document!');
            }
            
            // console.log(combinedData);
            // Fetch the first transaction document from the transactions collection
            const transactionsRef = collection(db, `users/${userId}/transactions`);
            const transactionQuery = query(transactionsRef, limit(1));
            const transactionDocs = await getDocs(transactionQuery);

            if (!transactionDocs.empty) {
                const firstTransaction = transactionDocs.docs[0];
                const transactionData = firstTransaction.data();

                // Extract the `validity` field from the "plan" map
                // if (transactionData) {
                    const validity = transactionData.packvalidtill;
                    const seconds = validity.seconds;
                    const nanoseconds = validity.nanoseconds;
                    
                    // Convert to milliseconds by adding seconds and nanoseconds (in milliseconds)
                    const milliseconds = seconds * 1000 + nanoseconds / 1e6;
                    
                    // Create a new Date object
                    const validityDate = new Date(milliseconds);
                    
                    // Format the date as 'DD/MM/YYYY'
                    const day = String(validityDate.getUTCDate()).padStart(2, '0');
                    const month = String(validityDate.getUTCMonth() + 1).padStart(2, '0'); // Months are zero-indexed
                    const year = validityDate.getUTCFullYear();
                    
                    const formattedDate = `${day}/${month}/${year}`;
                    
                    // Now you can store the formatted date
                    combinedData = { ...combinedData, validity: formattedDate };
                    // console.log("combinedData", combinedData);
                // } else {
                //     console.log('No plan or validity found in the first transaction!');
                // }
            } else {
                console.log('No transactions found!');
            }

            setUserData(combinedData);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError(error);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        fetchUserData();

        // Cleanup function
        return () => {
            setUserData(null);
            setLoading(true);
            setError(null);
        };
    }, [fetchUserData]);

    return { userData, loading, error };
};

export default useUserData;
