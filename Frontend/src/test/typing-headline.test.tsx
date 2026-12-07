import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TypingHeadline } from '@/components/ui/TypingHeadline';

describe('TypingHeadline', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('reveals each character with a 100ms delay between characters', () => {
    vi.useFakeTimers();

    const { container } = render(
      <TypingHeadline primaryText="ABCD" accentText="XY" charDelayMs={100} />
    );

    // Accessible full label is immediately available
    expect(screen.getByRole('heading', { level: 1, name: 'ABCD XY' })).toBeInTheDocument();

    const liveNodes = container.querySelectorAll('.typing-line-live');
    expect(liveNodes).toHaveLength(2);
    expect(liveNodes[0].textContent).toBe('');
    expect(liveNodes[1].textContent).toBe('');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(liveNodes[0].textContent).toBe('A');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(liveNodes[0].textContent).toBe('AB');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(liveNodes[0].textContent).toBe('ABCD');
    expect(liveNodes[1].textContent).toBe('');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(liveNodes[1].textContent).toBe('X');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(liveNodes[1].textContent).toBe('XY');
  });
});
