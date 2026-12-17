<?php

declare(strict_types=1);

/*
 * Klaro Consent Manager bundle for Contao Open Source CMS
 *
 * Copyright (c) 2022 pdir / digital agentur // pdir GmbH
 *
 * @package    klaro-consent-manager
 * @link       https://pdir.de/consent/
 * @license    LGPL-3.0-or-later
 * @author     Mathias Arzberger <develop@pdir.de>
 * @author     Christian Mette <develop@pdir.de>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

namespace Pdir\ContaoKlaroConsentManager\EventListener;

use Contao\CoreBundle\Event\LayoutEvent;
use Pdir\ContaoKlaroConsentManager\Hooks\GeneratePageHook;

/**
 * Adds Klaro to pages with a modern page layout (Contao 5.6+).
 *
 * Modern layouts are rendered without PageRegular, so the generatePage hook is
 * never triggered. Contao dispatches the LayoutEvent instead, before the layout
 * template is rendered. The listener is registered by event name in services.yml,
 * so older Contao versions without LayoutEvent are not affected.
 */
class LayoutListener
{
    /**
     * @var GeneratePageHook
     */
    private $generatePageHook;

    public function __construct(GeneratePageHook $generatePageHook)
    {
        $this->generatePageHook = $generatePageHook;
    }

    public function __invoke(LayoutEvent $event): void
    {
        $layout = $event->getLayout();

        if (null === $layout) {
            return;
        }

        ($this->generatePageHook)($event->getPage(), $layout);
    }
}
