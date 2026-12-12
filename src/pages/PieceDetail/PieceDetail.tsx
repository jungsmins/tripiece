import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import PieceCard from '@/components/PieceCard';
import Textarea from '@/components/ui/Textarea';
import { usePieceStore } from '@/stores/piece';
import type { Piece, PieceType } from '@/types/piece';

import * as styles from './PieceDetail.css';

const TYPE_OPTIONS: { value: PieceType; label: string }[] = [
  { value: 'map', label: '지도' },
  { value: 'text', label: '글' },
  { value: 'canvas', label: '그림' },
];

export default function PieceDetail() {
  const id = useParams().pieceId;
  const piece = usePieceStore(state => state.pieces).find(
    item => item.id === id,
  );
  const [draft, setDraft] = useState<Piece | undefined>(piece);
  const navigate = useNavigate();

  if (!piece || !draft) return null;

  function handleBackToCanvas() {
    navigate('..', { replace: true });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <Modal
      className={styles.modal}
      onRequestClose={handleBackToCanvas}
      aria-label="조각 상세"
    >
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
                <PieceCard piece={draft} isDragging={false} />
              </div>
            </div>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>기본 정보</h2>
              </div>
              <div className={styles.fieldRow}>
                <Field label="제목" className={styles.rowItem}>
                  <Input
                    value={draft.title}
                    onChange={e =>
                      setDraft({ ...draft, title: e.target.value })
                    }
                    placeholder="제목을 입력하세요."
                  />
                </Field>
                <div className={[styles.field, styles.rowItem].join(' ')}>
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
              <Field label="설명">
                <Textarea
                  value={draft.description}
                  onChange={e =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  placeholder="할 일, 준비물, 예약 정보 등을 적어 놓으세요."
                />
              </Field>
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
              {draft.content.type === 'text' ? (
                <Field label="카드 글">
                  <Textarea
                    value={draft.content.text}
                    onChange={e =>
                      setDraft({
                        ...draft,
                        content: { type: 'text', text: e.target.value },
                      })
                    }
                    maxLength={200}
                    placeholder="캔버스 카드에 그대로 보일 짧은 글을 적어 보세요."
                  />
                </Field>
              ) : null}
              <Field label="위치">
                <Input placeholder="위치 선택은 준비 중이에요" disabled />
              </Field>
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
    </Modal>
  );
}
