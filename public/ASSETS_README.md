# Public folder – how the site uses your assets

Files in `public/` are served from the site root. Use these paths so the app picks up your images and videos.

## Video

| File in public       | Used for                    |
|----------------------|-----------------------------|
| `hero-bg.mp4`        | Artist profile hero background (fullscreen) |

If `hero-bg.mp4` is missing, the artist page falls back to an external placeholder video.

## Artist photos (homepage & profile)

| File in public        | Used for                    |
|-----------------------|-----------------------------|
| `images/felix.png`    | Felix – card and profile    |
| `images/bremmen.png`  | Bremmen – card and profile  |
| `images/keshia.png`   | Keshia – card and profile   |

Place artist photos in `public/images/` as `{artist-id}.png` (or we can add .jpg support).  
If a file is missing, the site shows a placeholder icon.

## Portfolio (artist profile “Recent Masterpieces”)

| File in public       | Used for                    |
|----------------------|-----------------------------|
| `portfolio/1.jpg`   | First slot                  |
| `portfolio/2.jpg`   | Second slot                 |
| `portfolio/3.jpg`   | Third slot                  |
| `portfolio/4.jpg`   | Fourth slot                 |

Same image can be used for all artists, or you can switch to per-artist folders later (e.g. `portfolio/felix/1.jpg`).

---

**Example layout:**

```
public/
  hero-bg.mp4
  images/
    felix.png
    bremmen.png
    keshia.png
  portfolio/
    1.jpg
    2.jpg
    3.jpg
    4.jpg
```

You can use different filenames; if you do, we can update the code to match.
