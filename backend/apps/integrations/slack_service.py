import requests
from django.conf import settings

class SlackService:
    def send_report(self, meeting, webhook_url=None):
        """
        Sends a meeting intelligence report to Slack via Incoming Webhook.
        """
        url = webhook_url or getattr(settings, 'SLACK_WEBHOOK_URL', None)
        if not url:
            return False, "Slack Webhook URL not configured."

        blocks = [
            {
                "type": "header",
                "text": {
                    "type": "plain_text",
                    "text": f"🧠 Meet IQ Intelligence Report: {meeting.name}"
                }
            },
            {
                "type": "section",
                "text": {
                    "type": "mrkdwn",
                    "text": f"*Summary*\n{meeting.summary}"
                }
            },
            {
                "type": "divider"
            },
            {
                "type": "section",
                "text": {
                    "type": "mrkdwn",
                    "text": "*Top Action Items*"
                }
            }
        ]

        # Add top 3 action items
        for item in meeting.action_items.all()[:3]:
            blocks.append({
                "type": "section",
                "text": {
                    "type": "mrkdwn",
                    "text": f"• *{item.task}* (Owner: {item.owner}, Priority: {item.priority})"
                }
            })

        blocks.append({
            "type": "actions",
            "elements": [
                {
                    "type": "button",
                    "text": {
                        "type": "plain_text",
                        "text": "View Full Report"
                    },
                    "url": f"{settings.FRONTEND_URL}/results/{meeting.id}",
                    "style": "primary"
                }
            ]
        })

        try:
            response = requests.post(url, json={"blocks": blocks})
            return response.status_code == 200, response.text
        except Exception as e:
            return False, str(e)

slack_service = SlackService()
