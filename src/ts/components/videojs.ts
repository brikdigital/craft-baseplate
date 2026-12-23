const visible = new WeakMap<HTMLVideoElement, boolean>();
const pausedByUser = new WeakSet<HTMLVideoElement>();
const pausedByScroll = new WeakSet<HTMLVideoElement>();
let observer: IntersectionObserver | undefined;

function getObserver() {
	observer ??= new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				const video = entry.target as HTMLVideoElement;
				if (!video.isConnected) {
					observer?.unobserve(video);
					continue;
				}

				visible.set(video, entry.isIntersecting);

				if (entry.isIntersecting && video.dataset.src && !video.hasAttribute('src')) {
					video.setAttribute('src', video.dataset.src);
					continue;
				}
				if (entry.isIntersecting) {
					const autoplay = video.dataset.autoplayInit && !pausedByUser.has(video);
					if (video.paused && (autoplay || pausedByScroll.has(video))) video.play().catch(() => {});
					pausedByScroll.delete(video);
				} else if (!video.paused) {
					pausedByScroll.add(video);
					video.pause();
				}
			}
		},
		{ threshold: 0.25 },
	);
	return observer;
}

export default async function () {
	await import('@videojs/html/ui/container');
	await import('@videojs/html/video/player');
	await import('@videojs/html/ui/poster');
	await import('@videojs/html/ui/play-button');
	if (document.querySelector('youtube-video')) await import('@videojs/html/media/youtube-video');
	if (document.querySelector('vimeo-video')) await import('@videojs/html/media/vimeo-video');

	// A click anywhere on an inline video presses its play button
	for (const container of document.querySelectorAll<HTMLElement>('video-player media-container')) {
		if (container.dataset.clickInit) continue;
		container.dataset.clickInit = 'true';

		const button = container.querySelector<HTMLElement>('media-play-button');
		container.addEventListener('click', (event) => {
			if (button && !button.contains(event.target as Node)) button.click();
		});
	}

	// Every inline video pauses while it is off screen
	for (const video of document.querySelectorAll<HTMLVideoElement>(
		'video-player :is(video, youtube-video, vimeo-video)',
	)) {
		getObserver().observe(video);
	}

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		for (const video of document.querySelectorAll<HTMLElement>('video-player [data-autoplay]')) {
			video.removeAttribute('autoplay');
			video.removeAttribute('muted');
			(video as HTMLMediaElement).muted = false;
			if (video.dataset.src && !video.hasAttribute('src')) {
				video.setAttribute('src', video.dataset.src);
			}
		}
		return;
	}

	for (const video of document.querySelectorAll<HTMLVideoElement>(
		'video-player :is(video, youtube-video, vimeo-video)[data-autoplay]',
	)) {
		if (video.dataset.autoplayInit) continue;
		video.dataset.autoplayInit = 'true';

		video.addEventListener('pause', () => {
			if (visible.get(video)) pausedByUser.add(video);
		});
		video.addEventListener('play', () => pausedByUser.delete(video));
	}
}
