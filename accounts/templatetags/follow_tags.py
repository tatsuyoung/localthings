# accounts/templatetags/follow_tags.py
from django import template

register = template.Library()


@register.simple_tag
def mutual_follow_status(is_following, is_followed_by):

    if is_following and is_followed_by:
        return "相互フォロー中です"

    elif is_following:
        return "フォロー中です"

    elif is_followed_by:
        return "フォローされています"

    return ""