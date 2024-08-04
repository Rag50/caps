import { useState, useEffect, useCallback } from 'react';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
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
            const docRef = doc(db, 'users', userId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setUserData(docSnap.data());
            } else {
                console.log('No such document!');
                setUserData(null);
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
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

