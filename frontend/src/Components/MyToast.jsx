import React from 'react';
import { Toast } from 'react-bootstrap';

function MyToast({ children }) {
    const toastCss = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1,
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)',
        transition: '0.3s'
    };

    return (
        <div style={toastCss}>
            <Toast 
                className={`border border-${children.type} bg-${children.type} text-white`} 
                show={children.show}
                autohide
                delay={3000}
            >
                <Toast.Header className={`bg-${children.type} text-white`} closeButton={false}>
                    <strong className="me-auto">Notification</strong>
                </Toast.Header>
                <Toast.Body>
                    {children.message}
                </Toast.Body>
            </Toast>
        </div>
    );
}

export default MyToast;