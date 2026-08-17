/**
# !name = pixiv本地伪装
# !desc = pixiv > v8.5.0
# !author = theload9638

[rewrite_local]
^https?:\/\/app-api\.pixiv\.net\/v1\/user\/me\/state url jsonjq-response-body '.profile.is_premium=true|.profile.x_restrict=2'
^https?:\/\/app-api\.pixiv\.net\/v2\/user\/detail\?user_id= url jsonjq-response-body '.profile.is_premium=true'
^https?:\/\/oauth\.secure\.pixiv\.net\/auth\/token url jsonjq-response-body '.user.is_premium=true|.user.x_restrict=2|.response.user.is_premium=true|.response.user.x_restrict=2'
^https?:\/\/www\.pixiv\.net\/ajax\/setting\/self url jsonjq-response-body '.body.user_status.ads_disabled=true|.body.user_status.show_ads=false|.body.user_status.user_premium="1"|.body.user_status.sensitive_view_setting=1'
^https?:\/\/www\.pixiv\.net\/ajax\/setting\? url jsonjq-response-body '.body.ads=false|del(.body.zoneConfig.ad_logo)'


[mitm]
hostname = www.pixiv.net,oauth.secure.pixiv.net,app-api.pixiv.net


*/
