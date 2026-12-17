import lightGallery from 'lightgallery';
import lgVideo from 'lightgallery/plugins/video';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-video.css';
import '@css/components/lightgallery.css';

import caretLeft from '#/img/icons/ph-caret-left.svg?raw';
import caretRight from '#/img/icons/ph-caret-right.svg?raw';
import dotsThree from '#/img/icons/ph-dots-three.svg?raw';
import x from '#/img/icons/ph-x.svg?raw';

const isEmbed = (url: string) => /youtu\.?be|vimeo\./.test(url);

export default function lightgallery() {
	const links = document.querySelectorAll<HTMLAnchorElement>('[data-lightbox]');

	links.forEach((link) => {
		if (link.dataset.lgInit) return;
		link.dataset.lgInit = 'true';

		const autoplay = link.dataset.autoplay === 'true';
		const poster = autoplay || isEmbed(link.href) ? undefined : link.dataset.poster;
		const ext = link.pathname.split('.').pop() ?? 'mp4';
		const item = isEmbed(link.href)
			? { src: link.href, poster }
			: {
					poster,
					video: {
						source: [{ src: link.href, type: `video/${ext}` }],
						tracks: [],
						attributes: {
							preload: 'metadata',
							controls: true,
							playsinline: true,
							...(autoplay && { muted: true }),
							poster,
						} as unknown as HTMLVideoElement,
					},
				};

		const gallery = lightGallery(link, {
			dynamic: true,
			dynamicEl: [item],
			plugins: [lgVideo],
			icons: {
				close: x,
				prev: caretLeft,
				next: caretRight,
				more: dotsThree,
			},
			licenseKey: import.meta.env.VITE_LIGHTGALLERY_LICENSE_KEY || undefined,
			autoplayFirstVideo: autoplay,
			videoFacade: !autoplay,
			youTubePlayerParams: { mute: autoplay ? 1 : 0, autoplay: autoplay ? 1 : 0 },
			vimeoPlayerParams: { muted: autoplay ? 1 : 0, autoplay: autoplay ? 1 : 0 },
			counter: false,
			download: false,
			loop: false,
		});

		link.addEventListener('click', (event) => {
			event.preventDefault();
			gallery.openGallery(0);
		});
	});
}
