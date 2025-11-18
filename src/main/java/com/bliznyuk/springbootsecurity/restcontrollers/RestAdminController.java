package com.bliznyuk.springbootsecurity.restcontrollers;

import com.bliznyuk.springbootsecurity.model.Role;
import com.bliznyuk.springbootsecurity.model.User;
import com.bliznyuk.springbootsecurity.service.RoleService;
import com.bliznyuk.springbootsecurity.service.UserService;
import com.bliznyuk.springbootsecurity.service.UserServiceImpl;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class RestAdminController {
    @Autowired
    private HttpServletRequest request;
    private final UserService userService;
    private final RoleService roleService;
    private final UserServiceImpl userServiceImpl;

    @Autowired
    public RestAdminController(UserService userService, RoleService roleService, UserServiceImpl userServiceImpl) {
        this.userService = userService;
        this.roleService = roleService;
        this.userServiceImpl = userServiceImpl;
    }

    @GetMapping("/roles")
    public List<Role> getAllRoles() {
        return roleService.findAll();
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.findAll();
    }

    @PostMapping("/users")
    public ResponseEntity<User> addUser(@RequestBody User newUser) {
        Set<Role> roles = newUser.getRoles();

        // Если роли не пришли из JSON — назначаем дефолтную роль
        if (roles == null || roles.isEmpty()) {
            Role defaultRole = roleService
                    .findByName("ROLE_USER")
                    .orElseThrow();
            roles = new HashSet<>();
            roles.add(defaultRole);
        } else {
            // Преобразуем переданные id ролей в реальные Role из БД
            Set<Long> roleIds = roles.stream()
                    .map(Role::getId)
                    .collect(Collectors.toSet());
            roles = new HashSet<>(roleService.findAllById(roleIds));
        }

        newUser.setRoles(roles);

        userService.save(newUser);
        return ResponseEntity.ok(newUser);
    }

    @PostMapping("/delete")
    public ResponseEntity<Void> deleteUser(@RequestParam("id") long id) {
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/update")
    public ResponseEntity<User> updateUser(@RequestBody User userUpd) {
        // Обновляем роли
        Set<Role> roles;
        if (userUpd.getRoles() != null && !userUpd.getRoles().isEmpty()) {
            Set<Long> roleIds = userUpd.getRoles().stream()
                    .map(Role::getId)
                    .collect(Collectors.toSet());
            roles = new HashSet<>(roleService.findAllById(roleIds));
        } else {
            roles = new HashSet<>();
            roles.add(roleService.findByName("ROLE_USER").orElseThrow());
        }
        userUpd.setRoles(roles);

        userService.updateUser(userUpd);

        // Если редактируем текущего пользователя, обновляем SecurityContext
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentEmail = auth.getName();

        if (currentEmail.equals(userUpd.getEmail())) {
            UserDetails updatedUserDetails = userServiceImpl.loadUserByUsername(userUpd.getEmail());

            // Если удалили у себя роль ADMIN, логаутим
            if (userUpd.getRoles().stream().noneMatch(r -> r.getName().equals("ROLE_ADMIN"))) {
                SecurityContextHolder.clearContext();
                return ResponseEntity.status(401).build(); // 401 Unauthorized
            }

            Authentication newAuth = new UsernamePasswordAuthenticationToken(
                    updatedUserDetails,
                    auth.getCredentials(),
                    updatedUserDetails.getAuthorities()
            );
            SecurityContextHolder.getContext().setAuthentication(newAuth);
        }
        return ResponseEntity.ok(userUpd);
    }
}