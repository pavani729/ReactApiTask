
import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import "../../assets/css/ModalData.css"

function ModalData({ isOpen, toggle, btnSave, btnCancel, title, modalbody }) {

    return (
        <div>

            <Modal isOpen={isOpen} toggle={toggle} centered >
                <ModalHeader toggle={undefined}>{title}</ModalHeader>
                <ModalBody>


                    {modalbody()}

                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={toggle}>
                        {btnSave ? btnSave : "Save"}
                    </Button>
                    <Button color="secondary" onClick={toggle}>
                        {btnCancel ? btnCancel : "Cancel"}
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}




export default ModalData