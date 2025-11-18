package com.bliznyuk.springbootsecurity.service;


import com.bliznyuk.springbootsecurity.model.User;

import java.util.List;

public interface UserService {
    List<User> findAll();
    boolean existsByRolesName(String roleName);
    void updateUser(User user);
    void deleteUserById(long id);
    User getUserById(long id);
    List<User> getUsers();
    User save(User user);
}
