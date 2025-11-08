{{- define "event-management.name" -}}
event-management
{{- end }}

{{- define "event-management.fullname" -}}
{{ include "event-management.name" . }}
{{- end }}
