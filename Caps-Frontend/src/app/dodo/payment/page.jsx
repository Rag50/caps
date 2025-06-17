'use client';

import { useContext, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PaymentStatus from '@/components/paymentStatus/PaymentStatus';
import useUserData from '@/hooks/useUserData';
import { sidebarContext } from '@/app/layout';
import { collection, doc, getDocs, getFirestore, query, updateDoc, where } from 'firebase/firestore';
import { app } from "../../../utils/firebaseConfig";

const db = getFirestore(app);

export default function DodoPaymentPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [statusText, setStatusText] = useState('Processing your payment...');
    const { user } = useContext(sidebarContext);
    const { userData, loading, error } = useUserData(user?.uid);
    let planData;

    useEffect(() => {
        if (!user?.uid) return; // Don't run if user isn't loaded yet

        const paymentId = searchParams.get('payment_id');
        const status = searchParams.get('status');

        if (!paymentId) {
            setStatusText('Missing payment_id');
            return;
        }

        async function verifyPayment() {
            try {
                const res = await fetch(
                    `https://captioncraftbackend.lol/api/verify-dodo-payment?payment_id=${paymentId}&status=${status}`
                );
                const data = await res.json();

                if (!res.ok) {
                    setStatusText(data.error || 'Payment failed.');
                    return;
                }

                try {
                    const q = query(
                        collection(doc(db, "users", user?.uid), "transactions"),
                        where("paymentId", "==", paymentId)
                    );

                    const snapshot = await getDocs(q);
                    if (!snapshot.empty) {
                        const docRef = snapshot.docs[0].ref;
                        const docSnap = snapshot.docs[0];
                        planData = docSnap.data().plan;
                        await updateDoc(docRef, { paymentStatus: "succeeded" });
                    }


                    const userDocRef = doc(db, "users", user.uid);


                    await updateDoc(userDocRef, {
                        usertype: "premium",
                        videomins: planData.features[0].mins,
                    });

                    setStatusText('Payment processed! Redirecting...');
                    setTimeout(() => router.push('/'), 3000);
                } catch (dbError) {
                    console.error('Database update error:', dbError);
                    setStatusText('Payment verified but failed to update user data.');
                }

            } catch (err) {
                console.error('Verification error:', err);
                setStatusText('Something went wrong verifying your payment.');
            }
        }

        verifyPayment();
    }, [searchParams, router, user?.uid]);

    return <PaymentStatus statusText={statusText} />;
}
