=== Cookie Notice | inventivo ===
Contributors: inventivogermany
Plugin Name:  Cookie Notice | inventivo
Plugin URI:   https://www.inventivo.de/webseiten/wordpress-plugins
Description:  Display a Cookie Notice in a popup
Version:      1.0.8
Author:       Nils Harder
Author URI:   https://www.inventivo.de
Tags: cookie notice, cookie hinweis, cookie popup, inventivo
Requires at least: 5.0
Requires PHP: 7.4
Tested up to: 7.2
Stable tag: 1.0.8
Text Domain: inventivo-cookie-notice
Domain Path: /languages
License:      GPL2
License URI:  https://www.gnu.org/licenses/gpl-2.0.html

Display a Cookie Notice in a popup

== Description ==

NOTE: INSTALLING THIS PLUGIN ALONE DOES NOT MAKE YOUR SITE GDPR COMPLIANT. PLEASE CONSULT A LAWYER IF YOU ARE NOT SURE WHAT TO DO.

Cookie Notice - WordPress Plugin

This plugin displays a cookie notice at the bottom of your WordPress website. You can choose between right, centered full width oder left placement of the popup and adopt colors and texts.

When the visitor clicks the accept button, a cookie is set for a certain amount of days (configurable). The cookie notice will show up again after the amount of days configured or once cookies are cleared.

Visit our <a href="https://www.inventivo.de">website</a> in order to see the plugin in action.

Small and simple:
- Responsive - fits to all screens
- Easy configuration
- Lightweight code

Get your Cookie notice Plugin now!

How it works:

1. Upload the Plugin
2. Activate the Plugin
3. Configure the plugin to fit to your needs.

== Installation ==

Use WordPress' Add New Plugin feature, searching "Cookie Notice | inventivo", or download the archive and:

1. Unzip the archive on your computer  
2. Upload `inventivo-cookie-notice` directory to the `/wp-content/plugins/` directory
3. Activate the plugin through the 'Plugins' menu in WordPress
4. Go to Settings -> Cookie Notice | inventivo and customize colors and texts as needed

== Frequently Asked Questions ==


== Screenshots ==


== Changelog ==

1.0.8 Security: texts, link, colors and sizes from the settings are now checked when saving and on output, and texts are inserted as plain text. Please update. The accept button is now a real button element and can be used with the keyboard. A cookie duration below one day or without a number falls back to 365 days. Removed the close icon of the admin notice, which hid it only until the next page. The Dismiss link hides it permanently.
1.0.7 Tested with WordPress 7.2 on PHP 7.4, 8.4 and 8.6. Fixed PHP warnings about undefined variables on the settings page.
1.0.6 Tested with WordPress 7.1 on PHP 7.4, 8.3 and 8.4. Settings now fall back to defaults, which removes the PHP 8 warnings that occurred on every page view before the first save. Dismissing the admin notice now requires a valid nonce, which closes a request forgery gap without locking out editors and authors. Translations are loaded on init. Replaced the deprecated jQuery click() shorthand. The admin notice now links to a page that exists again, and its stylesheet uses a plugin specific handle so it no longer collides with our other plugins.
0.3.5 Updated plugin description

0.3.0 Added advanced style control, background can be gradient

0.2.7 Added wpml-config.xml and switched to github

0.2.4 Updated settings page

0.2.0 Added screenshots

0.1.9 readme.txt update

0.1.8 CSS modification

0.1.7 Fixed js bug + added language strings

0.1.6 Added configuration for cookie duration in days

0.1.5 Modified CSS

0.1.4 Added advanced click logic

0.1.1 Added Plugin Icon and Banner

0.1.0 Added Plugin Icon and Banner

0.0.9 Fixed string translation

0.0.8 Small fix to alignment feature

0.0.7 Added Alignment option to use popup on left side, full width or right side

