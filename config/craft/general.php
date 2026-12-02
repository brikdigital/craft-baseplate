<?php
/**
 * General Configuration
 *
 * All of your system's general configuration settings go in here. You can see a
 * list of the available settings in vendor/craftcms/cms/src/config/GeneralConfig.php.
 *
 * @see \CraftCms\Cms\Config\GeneralConfig
 * @link https://craftcms.com/docs/5.x/reference/config/general.html
 */

use CraftCms\Cms\Config\AssetsConfig;
use CraftCms\Cms\Config\BackupsConfig;
use CraftCms\Cms\Config\CpConfig;
use CraftCms\Cms\Config\GeneralConfig;
use CraftCms\Cms\Config\GqlConfig;
use CraftCms\Cms\Config\QueueConfig;
use CraftCms\Cms\Config\RoutingConfig;
use CraftCms\Cms\Config\SecurityConfig;
use CraftCms\Cms\Config\UsersConfig;

return GeneralConfig::create()
    ->allowAdminChanges(env('ALLOW_ADMIN_CHANGES'))
    ->disallowRobots(env('DISALLOW_ROBOTS'))

    ->assets(AssetsConfig::create()
        ->allowedFileExtensions(['jpg', 'png', 'jpeg', 'webp', 'gif', 'svg', 'mp4', 'wov', 'mp3', 'wav', 'pdf', 'zip', 'csv', 'rar'])
        ->maxUploadFileSize('256M')
        ->extraAllowedFileExtensions(['json'])
    )
    ->routing(RoutingConfig::create()
        ->cpTrigger(env('CP_TRIGGER', 'brikcp'))
        ->baseCpUrl(env('CRAFT_BASE_CP_URL'))
        ->loginPath(false)
    )
    ->gql(GqlConfig::create()
        ->enabled(false)
    )
    ->cp(CpConfig::create()
        ->defaultLocale('nl-NL')
    )
    ->backups(BackupsConfig::create()
        ->max(2)
    )
    ->queue(QueueConfig::create()
        ->runAutomatically(false)
    )

//    ->userSessionDuration(30*(24*60*60))
    ->defaultWeekStartDay(1)
    ->preloadSingles()
    ->defaultSearchTermOptions(['subLeft' => true, 'subRight' => true])
//    ->errorTemplatePrefix('errors/')
    ->timezone('Europe/Amsterdam')
    ->defaultCountryCode('NL')
//    ->defaultCpLanguage('nl-NL') // this causes an exception?
//    ->omitScriptNameInUrls(true)
//    ->usePathInfo(true)
    ->sendPoweredByHeader(false)
    ->maxRevisions(5)
//    ->generateTransformsBeforePageLoad()
    ->aliases([
        '@webroot' => public_path(),
    ])
;
