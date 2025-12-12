'use client';

import { Alert } from '@mantine/core';
import { Parametri } from '@/props/Parametri';

const Notifiche = (props: Parametri) => {
  return (
    <Alert withCloseButton={false} variant="light" color={props.color} title={props.title}>
      {props.message}
    </Alert>
  );
};

export default Notifiche;
