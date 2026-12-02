import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);

// 4K-Ausgabe: das 1080p-Layout wird mit doppelter Pixeldichte gerendert (gestochen scharf, kein Hochskalieren)
Config.setScale(2);
