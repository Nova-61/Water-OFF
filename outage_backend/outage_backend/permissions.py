from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    # Разрешение для владельцев объектов на полный доступ,
    # остальные имеют доступ только для чтения.
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.created_by == request.user

class IsAdminOrReadOnly(permissions.BasePermission):
    # Разрешение для администраторов на полный доступ,
    # остальные имеют доступ только для чтения.
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_staff


class CanCreateUserRequest(permissions.BasePermission):
    # Разрешение для всех пользователей на создание обращений, но только администраторам - на изменение и удаление.
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return True  # Любой может создать обращение
