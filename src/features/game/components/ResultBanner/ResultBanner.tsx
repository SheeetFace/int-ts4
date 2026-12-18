import { Text } from '@mantine/core';
import { RESULT_TITLE } from '../../constants';
import styles from './ResultBanner.module.css';
import type { RoundResult } from '../../types';

type ResultBannerProps = {
  result: RoundResult;
}

const RESULT_STYLE: Record<RoundResult, string> = {
  win: styles.win,
  lose: styles.lose,
  draw: styles.draw,
}

export function ResultBanner({ result }: ResultBannerProps) {

  return (
    <Text
      fw={900}
      tt="uppercase"
      fz={{ sm: 44 }}
      className={`${styles.result} ${RESULT_STYLE[result]}`}
    >
      {RESULT_TITLE[result]}
    </Text>
  )
}