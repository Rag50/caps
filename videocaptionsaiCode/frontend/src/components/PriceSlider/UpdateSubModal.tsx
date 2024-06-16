import React from 'react';
import {
    Modal,
    Button,
    Text,
    Loading,
} from "@nextui-org/react";
import { IconCheck } from '@tabler/icons';

const UpdateSubModal = ({visible,setVisible}:any) => {

    const closeHandler = () => {
        setVisible(false);
        window.location.reload();
    };
    return (
        <Modal
            closeButton
            aria-labelledby="modal-title"
            open={visible}
            onClose={closeHandler}
            className='gtag_update_success_modal'
        >
            <Modal.Header>
                <Text b size={18}>
                    Subscription updated successfully
                </Text>
            </Modal.Header>
            <Modal.Body >
                <div style={{ display: 'flex', justifyContent: 'center', 
                width: '100%',borderRadius:'50px' }} >

            <IconCheck size={100} color='#3dfba2'/>
                </div>
            </Modal.Body>
            <Modal.Footer css={{ display: 'flex', flexDirection: 'column' }}>
                
            </Modal.Footer>
        </Modal>
    );
};

export default UpdateSubModal;