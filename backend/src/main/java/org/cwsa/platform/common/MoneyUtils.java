package org.cwsa.platform.common;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.UUID;

public final class MoneyUtils {
    private MoneyUtils() {}

    public static BigDecimal scale(BigDecimal value) {
        return (value == null ? BigDecimal.ZERO : value).setScale(2, RoundingMode.HALF_UP);
    }

    public static String nextId(String prefix) {
        return prefix + "-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
