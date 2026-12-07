import { Minus, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';

import Button from '@/components/ui/Button';
import PieceCard from '@/components/PieceCard';
import type { Piece, PieceType } from '@/types/piece';

import * as styles from './PieceDetail.css';

const TYPE_OPTIONS: { value: PieceType; label: string }[] = [
  { value: 'map', label: '지도' },
  { value: 'text', label: '글' },
  { value: 'canvas', label: '그림' },
];

const previewPiece: Piece = {
  id: 'preview',
  title: '공항 가기',
  description: '여권 챙기기\n카드 챙기기',
  durationMinutes: 90,
  content: { type: 'text', text: '출발 3시간 전 도착' },
  location: null,
  position: { x: 0, y: 0 },
};

export default function PieceDetail() {
  const navigate = useNavigate();

  function handleBackToCanvas() {
    navigate('..', { replace: true });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <div className={styles.container}>
      <div className={styles.dimmed}>
        <div className={styles.main}>
          <div className={styles.topBar}>
            <Button type="button" onClick={handleBackToCanvas} size="lg">
              닫기
            </Button>
            <Button type="button" size="lg" variant="dangerSubtle">
              조각 삭제
            </Button>
          </div>
          <div className={styles.body}>
            <div className={styles.preview}>
              <div className={styles.previewCard}>
                <div className={styles.previewScale}>
                  <PieceCard piece={previewPiece} isDragging={false} />
                </div>
              </div>
            </div>
            <form className={styles.form} onSubmit={handleSubmit}>
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>기본 정보</h2>
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor="piece-title" className={styles.label}>
                      제목
                    </label>
                    <input
                      id="piece-title"
                      className={styles.input}
                      placeholder="제목을 입력하세요."
                    />
                  </div>
                  <div className={styles.field}>
                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>진행 시간</legend>
                      <div className={styles.durationControls}>
                        <div className={styles.stepper}>
                          <button
                            type="button"
                            className={styles.stepButton}
                            aria-label="15분 줄이기"
                          >
                            <Minus size={16} />
                          </button>
                          <output className={styles.stepValue}>30분</output>
                          <button
                            type="button"
                            className={styles.stepButton}
                            aria-label="15분 늘리기"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </fieldset>
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="piece-description" className={styles.label}>
                    설명
                  </label>
                  <textarea
                    id="piece-description"
                    className={styles.textarea}
                    placeholder="할 일, 준비물, 예약 정보등을 적어놓으세요."
                  />
                </div>
              </section>
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>카드에 보일 내용</h2>
                </div>
                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>타입</legend>
                  <div className={styles.segmented}>
                    {TYPE_OPTIONS.map(option => (
                      <label key={option.value} className={styles.segment}>
                        <input
                          type="radio"
                          name="piece-type"
                          value={option.value}
                          defaultChecked={'text' === option.value}
                          className={styles.segmentInput}
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className={styles.field}>
                  <label htmlFor="piece-content" className={styles.label}>
                    카드 글
                  </label>
                  <textarea
                    id="piece-content"
                    className={styles.textarea}
                    maxLength={200}
                    placeholder="캔버스 카드에 그대로 보일 짧은 글을 적어 보세요."
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="piece-location" className={styles.label}>
                    위치
                  </label>
                  <input
                    id="piece-location"
                    className={styles.input}
                    placeholder="위치 선택은 준비 중이에요"
                    disabled
                  />
                </div>
              </section>
              <div className={styles.footer}>
                <Button type="button" onClick={handleBackToCanvas} size="lg">
                  취소
                </Button>
                <Button type="submit" size="lg" variant="primary">
                  저장하기
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
