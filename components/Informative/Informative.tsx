'use client';

import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Notifiche from '@/components/Notifiche/Notifiche';
import { appState } from '@/data/store';

const Informative = () => {
  const [_opened, { open, close }] = useDisclosure(false);
  const [getAppState, setAppState] = useAtom(appState);

  useEffect(() => {
    if (getAppState.isModalOpen) {
      open();
    } else {
      close();
    }
  }, [getAppState.isModalOpen]);

  const closeModal = () => {
    setAppState((currentState) => ({
      ...currentState,
      isModalOpen: false,
    }));
    close();
  };

  return (
    <Modal
      opened={getAppState.isModalOpen}
      onClose={closeModal}
      title="Info"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      <Notifiche
        isError={getAppState.modalData?.isError}
        message={getAppState.modalData?.message}
        title={getAppState.modalData?.title}
        color={getAppState.modalData?.color}
      />
    </Modal>
  );
};

export default Informative;
