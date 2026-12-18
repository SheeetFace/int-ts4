import { ActionIcon, CopyButton, Stack } from '@mantine/core';
import { IconCheck, IconCopy } from '@tabler/icons-react';
import styles from './ProofPanel.module.css';

type ProofPanelProps = {
    hash: string;
    secret?: string;
    title?: string;
};

export function ProofPanel({ hash, secret, title }: ProofPanelProps) {
    return (
        <div className={styles.panel}>
            <Stack gap={8}>
                <div className={`${styles.status} ${secret ? styles.revealed : styles.locked}`}>
                    {secret ? 'Computer move revealed' : 'Computer move hidden'}
                </div>
                <Row label="Hash(SHA-256)" value={hash} />
                {secret && title && <Row label="Computer move" value={title} />}
                {secret && <Row label="Secret key" value={secret} />}
            </Stack>
        </div>
    );
}

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div className={styles.row}>
            <div className={styles.field}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
            </div>
            <CopyButton value={value}>
                {({ copied, copy }) => (
                    <ActionIcon variant="default" size="sm" onClick={copy} aria-label={`Copy ${label}`}>
                        {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    </ActionIcon>
                )}
            </CopyButton>
        </div>
    );
}