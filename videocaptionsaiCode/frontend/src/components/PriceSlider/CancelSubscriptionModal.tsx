import React, { useState } from 'react';
import {
    Modal,
    Button,
    Text,
    Loading,
} from "@nextui-org/react";
import { useRouter } from 'next/navigation';
import { deleteSubscription } from '@/apis/paymentsApis';

const CancelSubscriptionModal = ({visible,setVisible}:any) => {
    const [canceling, setCanceling] = useState(false);

    const handler = () => setVisible(true);

    const router = useRouter();
    const closeHandler = () => {
        setVisible(false);
    };

    const handleSubscriptionDelete = async () => {
        setCanceling(true);
        await deleteSubscription();


        setTimeout(() => {
            setVisible(false);
            if (typeof window !== "undefined") {
                window.location.reload();
            }
        }, 6000);
    };
    return (
        <Modal
            closeButton
            aria-labelledby="modal-title"
            open={visible}
            onClose={closeHandler}
        >
            <Modal.Header>
                <Text b size={18}>
                    Are you sure you want to cancel?
                </Text>
            </Modal.Header>
            <Modal.Body >
                <p style={{ background: '#e7fded',padding:'10px',borderRadius:'5px' }}>

                Your access to VideoCaptionsAi will continue
                 until the end of your current billing
                cycle. You will not be charged any further beyond
                that date.
                </p>
            </Modal.Body>
            <Modal.Footer css={{display:'flex',flexDirection:'column'}}>
                <Button
                className='gtag_confirm_cancel_subscripton'
                    disabled={canceling}
                    color={"error"}
                    onPress={handleSubscriptionDelete}
                >
                    Cancel Subscription
                    {canceling && (
                        <>
                            &nbsp;
                            <Loading
                                type="spinner"
                                color="currentColor"
                                size="sm"
                            />
                        </>
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CancelSubscriptionModal;